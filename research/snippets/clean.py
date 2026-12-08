import sys, re
root = r"C:\dev\juangcarmona\talk-guardrails\.claude\worktrees\netcoreconf-presentation-review-9812d5\research\snippets\dotnet" + "\\"
seen = []
for line in sys.stdin:
    line = line.rstrip().replace(root, "")
    if line not in seen: seen.append(line)
print("\n".join(seen))
