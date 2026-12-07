# Snippets

Everything on screen in the deck that is code or console output comes from here, run for real on 6 December 2026 (.NET SDK 10.0.404, Node 24).

| Slide | Source | Output |
| --- | --- | --- |
| `soft-code`, `arch-test` | `dotnet/src/Orders.Api/Controllers/OrdersController.cs`, `dotnet/tests/Orders.ArchTests/ControllerRules.cs` | `output/arch-test.txt` (`dotnet test`) |
| `build-console` | `dotnet/Directory.Build.targets` | `output/msbuild-guard.txt`: add `src/Billing.Infrastructure` as a reference of `Orders.Api`, then `dotnet build src/Orders.Api` |
| (not on screen since the `ladder` sheet was cut) | `PrivateAssets="compile"` on the EF Core package in `Orders.Infrastructure.csproj` | `output/private-assets-build.txt` |
| `agent-hook`, `agent-console` | `hook/no-piped-verdicts.mjs` | `output/hook.txt`: the hook run by hand with the JSON Claude Code sends on stdin |

Sources for the later examples, in `more/`. Except where a file is named, their output is on the slides as it was captured and is not saved here.

| Slide | Source |
| --- | --- |
| `paint-skill` | `more/tokens/check-tokens.mjs`: fails on hex colours outside the token files |
| `banned` | `more/banned-apis/`: `BannedSymbols.txt`, the props, the `.editorconfig` that makes RS0030 an error and `Orders.Api/OrderService.cs`. Output re-run on 7 December 2026 (.NET SDK 11.0.100, help URL trimmed): `output/banned-apis.txt` |
| `nullable` | `more/nullable/`: nullable warnings as errors, `OrderService.cs` dereferencing a possible null (CS8602) |
| `migrations` | `more/ci/migrations.yml`: `dotnet ef migrations has-pending-model-changes` in CI |
| `stop-console` | `more/hook/tests-before-done.mjs`: Stop hook that runs `dotnet test` and checks `stop_hook_active` |
| `gaming` | `more/ci/check-pragmas.mjs`: fails on `#pragma warning disable` without a reason |

`clean.py` strips the absolute path of this folder from build output.

The guard also fires on projects that reach a forbidden project transitively (`Orders.ArchTests` through `Orders.Api`).
