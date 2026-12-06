# Snippets

Everything on screen in the deck that is code or console output comes from here, run for real on 6 December 2026 (.NET SDK 10.0.404, Node 24).

| Slide | Source | Output |
| --- | --- | --- |
| `soft-code`, `arch-test` | `dotnet/src/Orders.Api/Controllers/OrdersController.cs`, `dotnet/tests/Orders.ArchTests/ControllerRules.cs` | `output/arch-test.txt` (`dotnet test`) |
| `build-console` | `dotnet/Directory.Build.targets` | `output/msbuild-guard.txt`: add `src/Billing.Infrastructure` as a reference of `Orders.Api`, then `dotnet build src/Orders.Api` |
| `ladder` (impossible) | `PrivateAssets="compile"` on the EF Core package in `Orders.Infrastructure.csproj` | `output/private-assets-build.txt` |
| `agent-hook`, `agent-console` | `hook/no-piped-verdicts.mjs` | `output/hook.txt`: the hook run by hand with the JSON Claude Code sends on stdin |

`clean.py` strips the absolute path of this folder from build output.

The guard also fires on projects that reach a forbidden project transitively (`Orders.ArchTests` through `Orders.Api`).
