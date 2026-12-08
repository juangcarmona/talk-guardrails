from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
import re
import shlex
import shutil
import subprocess
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "output" / "netcoreconf"
IGNORE = shutil.ignore_patterns(".git", "bin", "obj", "node_modules", "TestResults")
ANSI = re.compile(r"\x1b\[[0-?]*[ -/]*[@-~]")
EXCERPTS: dict[str, dict] = {}


def run(name, args, folder, expected=0, pick=None, stdin=None):
    command = shlex.join(args)
    executable = shutil.which(args[0]) or args[0]
    print(f"{name}: {command}", flush=True)
    env = {**os.environ, "DOTNET_CLI_UI_LANGUAGE": "en-US", "NO_COLOR": "1", "CI": "true", "DO_NOT_TRACK": "1"}
    result = subprocess.run(
        [executable, *args[1:]], cwd=folder, text=True, encoding="utf-8", errors="replace",
        input=stdin, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, env=env, timeout=180, check=False,
    )
    output = ANSI.sub("", result.stdout)
    for root, separator in [(str(folder), os.sep), (folder.as_posix(), "/")]:
        output = output.replace(root + separator, "").replace(root, ".")
    output = "\n".join(line.rstrip() for line in output.splitlines()).rstrip()
    if output:
        output += "\n"
    if result.returncode != expected:
        raise RuntimeError(f"{name}: expected exit {expected}, got {result.returncode}\n{output}")
    log = f"$ {command}\nExit: {result.returncode}\n"
    if output:
        log += "\n" + output
    (OUTPUT / f"{name}.txt").write_text(log, encoding="utf-8")
    if pick:
        lines = list(dict.fromkeys(line.strip() for line in output.splitlines() if re.search(pick, line)))
        if not lines:
            raise RuntimeError(f"{name}: expected diagnostic missing\n{output}")
        EXCERPTS[name] = {"command": command, "lines": lines, "exitCode": result.returncode}
    return output


def replace_temporarily(path, contents, action):
    original = path.read_bytes() if path.exists() else None
    path.write_text(contents, encoding="utf-8")
    try:
        action()
    finally:
        if original is None:
            path.unlink()
        else:
            path.write_bytes(original)


def built(folder, name, *options, expected=0, pick=r"Build succeeded"):
    return run(name, ["dotnet", "build", "Shop.sln", "--no-restore", "-t:Rebuild", "--nologo", *options],
               folder, expected, pick)


def dotnet(folder):
    run("sdk", ["dotnet", "--version"], folder, pick=r"^\d+\.\d+\.\d+$")
    run("properties", ["dotnet", "msbuild", "src/Orders.Api/Orders.Api.csproj",
                       "-getProperty:Nullable,TreatWarningsAsErrors,EnforceCodeStyleInBuild,AnalysisLevel"],
        folder, pick="Nullable|TreatWarningsAsErrors|EnforceCodeStyleInBuild|AnalysisLevel")
    run("restore", ["dotnet", "restore", "Shop.sln"], folder)

    def rejected_controller():
        built(folder, "written")
        run("arch-test", ["dotnet", "test", "Shop.sln", "--no-build"], folder, 1, r"Assert.Empty\(\) Failure|Collection: \[")
    replace_temporarily(folder / "src/Orders.Api/Controllers/OrdersController.cs",
                        (folder / "fixtures/OrdersController.cs.txt").read_text(encoding="utf-8"), rejected_controller)

    def nullable():
        built(folder, "nullable-warning", "-p:TreatWarningsAsErrors=false", pick=r"warning CS8602")
        built(folder, "nullable-error", expected=1, pick=r"error CS8602")
    replace_temporarily(folder / "src/Orders.Api/OrderLabel.cs",
                        (folder / "fixtures/OrderLabel.cs.txt").read_text(encoding="utf-8"), nullable)
    replace_temporarily(folder / "src/Orders.Api/Commands/SubmitOrderHandler.cs",
                        (folder / "fixtures/SubmitOrderHandler.cs.txt").read_text(encoding="utf-8"),
                        lambda: built(folder, "cqs001", expected=1, pick=r"error CQS001"))

    project = folder / "src/Orders.Api/Orders.Api.csproj"
    reference = (folder / "fixtures/forbidden-reference.xml").read_text(encoding="utf-8").strip()
    changed = project.read_text(encoding="utf-8").replace("</Project>", f"  <ItemGroup>{reference}</ItemGroup>\n</Project>")
    replace_temporarily(project, changed, lambda: built(folder, "msbuild", expected=1, pick=r"must not reference"))

    built(folder, "corrected-build")
    run("corrected-test", ["dotnet", "test", "Shop.sln", "--no-build"], folder, pick=r"Passed!")
    run("format", ["dotnet", "format", "Shop.sln", "--verify-no-changes", "--no-restore"], folder)


def workflow(folder):
    shutil.copytree(ROOT / "workflow", folder, dirs_exist_ok=True, ignore=IGNORE)
    (folder / "scripts").mkdir()
    shutil.copy2(ROOT / "more/tokens/check-tokens.mjs", folder / "scripts/check-tokens.mjs")
    run("node-version", ["node", "--version"], folder)
    run("npm-version", ["npm", "--version"], folder)
    run("git-version", ["git", "--version"], folder)
    run("git-init", ["git", "init"], folder)
    run("npm-ci", ["npm", "ci", "--ignore-scripts", "--no-audit", "--no-fund"], folder)
    run("husky-prepare", ["npm", "run", "prepare"], folder)
    run("husky-path", ["git", "config", "--local", "--get", "core.hooksPath"], folder, pick=r"^\.husky/_$")
    run("workflow-restore", ["dotnet", "restore", "Shop.sln"], folder)
    run("workflow-versions", ["npm", "ls", "--depth=0"], folder)

    git_commit = ["git", "-c", "user.name=Demo", "-c", "user.email=demo@example.invalid", "-c", "commit.gpgsign=false", "commit", "-m"]
    run("git-seed", ["git", "-c", "core.autocrlf=false", "add", ".gitignore"], folder)
    run("git-initial", [*git_commit, "chore: initialize demo"], folder)
    run("git-stage", ["git", "-c", "core.autocrlf=false", "add", "src/Orders.Api/Commands/SubmitOrderHandler.cs"], folder)
    run("commit-rejected", [*git_commit, "orders"], folder, 1, r"dotnet format|subject-empty|type-empty|commit-msg script failed")
    run("commit-accepted", [*git_commit, "feat: add order handler"], folder, pick=r"dotnet format|feat: add order handler")

    token_args = ["node", "scripts/check-tokens.mjs", "ui"]
    replace_temporarily(folder / "ui/OrderBadge.ts", (folder / "fixtures/OrderBadge.ts.txt").read_text(encoding="utf-8"),
                        lambda: run("tokens-rejected", token_args, folder, 1, r"raw hex colour|FAIL:"))
    run("tokens-accepted", token_args, folder, pick=r"OK:")

    spec_args = ["npx", "--no-install", "openspec", "validate", "--changes", "--no-interactive"]
    delta = folder / "openspec/changes/submit-order/specs/orders/spec.md"
    def rejected_spec():
        run("spec-rejected", spec_args, folder, 1, r"✗|Totals")
        run("spec-details", ["npx", "--no-install", "openspec", "validate", "submit-order", "--type", "change", "--no-interactive"],
            folder, 1, r"scenario|Requirement")
    replace_temporarily(delta, (folder / "fixtures/invalid-spec.md").read_text(encoding="utf-8"), rejected_spec)
    run("spec-accepted", spec_args, folder, pick=r"valid|pass|✓")

    hook = ["node", "scripts/no-piped-verdicts.mjs"]
    shutil.copy2(ROOT / "hook/no-piped-verdicts.mjs", folder / hook[1])
    run("hook-rejected", hook, folder, 2, r"The exit code", stdin=json.dumps({"tool_input": {"command": "dotnet test | tail -5"}}))
    run("hook-accepted", hook, folder, stdin=json.dumps({"tool_input": {"command": "set -o pipefail && dotnet test | tail -5"}}))


def main():
    parser = argparse.ArgumentParser(description="Run guardrail demos in a clean, anonymous temporary directory")
    parser.add_argument("suite", choices=["all", "dotnet", "workflow"], default="all", nargs="?")
    suite = parser.parse_args().suite
    OUTPUT.mkdir(parents=True, exist_ok=True)
    path = OUTPUT / "evidence.json"
    previous = json.loads(path.read_text(encoding="utf-8")) if suite != "all" and path.exists() else {}
    for kind, capture in [("dotnet", dotnet), ("workflow", workflow)]:
        if suite in ("all", kind):
            with TemporaryDirectory(prefix="guardrails-demo-") as directory:
                folder = Path(directory).resolve()
                shutil.copytree(ROOT / "dotnet", folder, dirs_exist_ok=True, ignore=IGNORE)
                capture(folder)
            path.write_text(json.dumps({**previous, **EXCERPTS}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()\n