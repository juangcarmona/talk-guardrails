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
    test_project = folder / "tests/Orders.ArchTests/Orders.ArchTests.csproj"
    local_version = (folder / "fixtures/local-package-version.xml").read_text(encoding="utf-8").strip()
    changed_test_project = test_project.read_text(encoding="utf-8").replace('<PackageReference Include="xunit" />', local_version)
    replace_temporarily(test_project, changed_test_project, lambda: run(
        "central-version", ["dotnet", "build", "tests/Orders.ArchTests/Orders.ArchTests.csproj"], folder, 1, r"error NU1008"))
    run("central-version-fixed", ["dotnet", "build", "tests/Orders.ArchTests/Orders.ArchTests.csproj"],
        folder, pick=r"Build succeeded")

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
    def rejected_rule(name, diagnostic):
        output = built(folder, name, expected=1, pick=rf"error {diagnostic}\b|Build FAILED")
        if not re.search(rf"error {diagnostic}\b", output):
            raise RuntimeError(f"{name}: expected diagnostic {diagnostic} missing\n{output}")
        if name == "sonar" and re.search(r"\berror CS\d+\b", output):
            raise RuntimeError(f"{name}: expected a Sonar failure without a compiler error\n{output}")

    program = folder / "src/Orders.Api/Program.cs"
    invalid_program = program.read_text(encoding="utf-8").replace("await app.RunAsync();", "app.Run();")
    replace_temporarily(program, invalid_program, lambda: rejected_rule("sonar", "S6966"))
    replace_temporarily(folder / "src/Orders.Api/OrderStyle.cs",
                        (folder / "fixtures/OrderStyle.cs.txt").read_text(encoding="utf-8"),
                        lambda: rejected_rule("namespace-style", "IDE0161"))
    replace_temporarily(folder / "src/Orders.Api/Commands/SubmitOrderHandler.cs",
                        (folder / "fixtures/SubmitOrderHandler.cs.txt").read_text(encoding="utf-8"),
                        lambda: built(folder, "cqs001", expected=1, pick=r"error CQS001"))

    project = folder / "src/Orders.Api/Orders.Api.csproj"
    reference = (folder / "fixtures/forbidden-reference.xml").read_text(encoding="utf-8").strip()
    changed = project.read_text(encoding="utf-8").replace("</Project>", f"  <ItemGroup>{reference}</ItemGroup>\n</Project>")
    def rejected_invoice_shortcut():
        replace_temporarily(project, changed, lambda: built(folder, "msbuild", expected=1, pick=r"must not reference"))
    replace_temporarily(folder / "src/Orders.Api/Controllers/OrderInvoicesController.cs",
                        (folder / "fixtures/OrderInvoicesController.cs.txt").read_text(encoding="utf-8"),
                        rejected_invoice_shortcut)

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
    run("commit-rejected", [*git_commit, "orders"], folder, 1, r"input: orders|subject-empty|type-empty|commit-msg script failed")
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
            folder, 1, r"\[ERROR\]")
    replace_temporarily(delta, (folder / "fixtures/invalid-spec.md").read_text(encoding="utf-8"), rejected_spec)
    run("spec-accepted", spec_args, folder, pick=r"valid|pass|✓")

    hook = ["node", "scripts/no-piped-verdicts.mjs"]
    shutil.copy2(ROOT / "hook/no-piped-verdicts.mjs", folder / hook[1])
    run("hook-rejected", hook, folder, 2, r"The exit code", stdin=json.dumps({"tool_input": {"command": "dotnet test | tail -5"}}))
    run("hook-accepted", hook, folder, stdin=json.dumps({"tool_input": {"command": "set -o pipefail && dotnet test | tail -5"}}))


def lighthouse(checkout):
    expected_commit = "bd7b519591fe0fc2eea110bb16d2de4d111d8e2f"
    commit = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=checkout, text=True).strip()
    if commit != expected_commit:
        raise RuntimeError(f"Expected Lighthouse at {expected_commit}, got {commit}")
    upstream = checkout / "src" / "dotnet"
    with TemporaryDirectory(prefix="guardrails-lighthouse-") as directory:
        folder = Path(directory).resolve()
        shutil.copytree(ROOT / "lighthouse-probe", folder, dirs_exist_ok=True, ignore=IGNORE)
        shutil.copytree(upstream, folder / "lighthouse", ignore=IGNORE)
        shutil.copy2(upstream / "global.json", folder)
        output = run("lighthouse-rejected", ["dotnet", "build", "Catalog/Catalog.csproj", "--nologo"],
                     folder, 1, r"error LH100[12]\b|Build FAILED")
        if not all(re.search(rf"error {rule}\b", output) for rule in ("LH1001", "LH1002")):
            raise RuntimeError(f"Both Lighthouse rules must reject the build\n{output}")

        catalog = folder / "Catalog" / "Catalog.csproj"
        handler = folder / "Catalog" / "SubmitOrderHandler.cs"
        build = ["dotnet", "build", "Catalog/Catalog.csproj", "--nologo"]
        handler_only = "\n".join(line for line in catalog.read_text(encoding="utf-8").splitlines()
                                 if "../Billing/Billing.csproj" not in line) + "\n"

        def verify_handler():
            failure = run("lighthouse-handler", build, folder, 1, r"error LH1001\b|Build FAILED")
            if set(re.findall(r"\berror ([A-Z]+\d+)\b", failure)) != {"LH1001"}:
                raise RuntimeError(f"Expected only LH1001 from the handler example\n{failure}")
            fixed = handler.read_text(encoding="utf-8").replace("public class SubmitOrderHandler",
                                                                "internal sealed class SubmitOrderHandler")
            replace_temporarily(handler, fixed, lambda: run("lighthouse-handler-fixed", build, folder, pick=r"Build succeeded"))

        replace_temporarily(catalog, handler_only, verify_handler)
    run("lighthouse-rehearsal", ["npm", "run", "verify:dotnet"], checkout,
        pick=r"^Build rejection rehearsal passed: LH1001 and LH1002 blocked the invalid module\.$")
    source = (upstream / "Lighthouse.Analyzers" / "BackendContractAnalyzer.cs").read_text(encoding="utf-8")
    descriptor = source.split('"LH1002"', 1)[1].split('description:', 1)[0].strip()
    check = source.split("    private static void CheckDependencies", 1)[1].split("\n    }", 1)[0]
    verifier = (checkout / "src/packages/cli/internal/verify-dotnet.mjs").read_text(encoding="utf-8")
    guard = verifier.split("  if (result.status === 0 || !/error LH1001", 1)[1].split("\n} finally", 1)[0]
    excerpts = {
        "commit": commit,
        "descriptor": ['"LH1002"' + descriptor.splitlines()[0], *[line.strip() for line in descriptor.splitlines()[1:]]],
        "checkDependencies": ["private static void CheckDependencies" + check.splitlines()[0], "{", "    // …", *check.splitlines()[-7:], "}"],
        "rehearsal": ["if (result.status === 0 || !/error LH1001" + guard.splitlines()[0], *[line[2:] for line in guard.splitlines()[1:]]],
    }
    (OUTPUT / "lighthouse-source.json").write_text(json.dumps(excerpts, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description="Run guardrail demos in a clean, anonymous temporary directory")
    parser.add_argument("suite", choices=["all", "dotnet", "workflow", "lighthouse"], default="all", nargs="?")
    parser.add_argument("--lighthouse-checkout", type=Path)
    args = parser.parse_args()
    suite = args.suite
    OUTPUT.mkdir(parents=True, exist_ok=True)
    path = OUTPUT / "evidence.json"
    previous = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    if suite == "lighthouse":
        if not args.lighthouse_checkout:
            parser.error("lighthouse requires --lighthouse-checkout")
        lighthouse(args.lighthouse_checkout.resolve())
    for kind, capture in [("dotnet", dotnet), ("workflow", workflow)]:
        if suite in ("all", kind):
            with TemporaryDirectory(prefix="guardrails-demo-") as directory:
                folder = Path(directory).resolve()
                shutil.copytree(ROOT / "dotnet", folder, dirs_exist_ok=True, ignore=IGNORE)
                capture(folder)
    path.write_text(json.dumps({**previous, **EXCERPTS}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
