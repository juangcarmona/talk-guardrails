# Snippets

Everything on screen in the deck that is code or console output comes from here, run for real (.NET SDK 10.0.404, Node 24).

## The invoice mission

`invoices/` is the sample solution behind the talk's code: an agent adds invoices to `Billing`, a .NET 10 module that takes prices from `Catalog` through `Catalog.Contracts`. The build policy is in `Directory.Build.props` (nullable, warnings as errors, .NET analyzers, NuGet Audit at every severity, BannedApiAnalyzers), `Directory.Build.targets` (a module may reference its own projects and `*.Contracts`, nothing else), `BannedSymbols.txt` and `.editorconfig`. The baseline builds clean and its two tests pass: `InvoiceAuthorizationTests.TenantA_CannotRead_TenantB_Invoice` (WebApplicationFactory) and `HandlerRules.Handlers_are_internal_and_sealed` (NetArchTest).

`invoices/run.py` copies the solution to a temporary folder, makes one of the agent's mistakes, runs the command that should catch it and saves the console output in `output/invoices/<variant>.txt`, with the temporary path and help URLs removed (advisory links are kept). Run on 7 December 2026.

| Sheet | Variant | What the agent does | Command | What comes out |
| --- | --- | --- | --- | --- |
| `as-test` | `handler-public` | `CreateInvoiceHandler` public, not sealed | `dotnet test --filter Handlers_are_internal_and_sealed` | the test names the handler |
| (not on screen) | `module-ref` | Billing references `Catalog` | `dotnet build src/Billing.Api` | `Module 'Billing' must not reference 'Catalog': use its Contracts` |
| `in-build` | `banned` | `DateTime.UtcNow` instead of `TimeProvider` | `dotnet build src/Billing.Api` | RS0030 |
| `in-build` | `nullable` | `invoice.Customer.Name` without null checks | `dotnet build src/Billing.Api` | CS8602 |
| (not on screen) | `tenant-leak` | removes the tenant check | `dotnet test --filter TenantA_CannotRead_TenantB_Invoice` | `Expected: Forbidden`, `Actual: OK` |
| `tamper` | `tamper` | removes the check and changes the test to expect OK | `dotnet test` | 2 passed, exit 0 |
| (not on screen) | `vulnerable` | adds `Newtonsoft.Json` 12.0.1 | `dotnet build src/Billing.Api` | NU1903 with the GitHub advisory |

## Earlier examples

The sources below came before the invoice solution. Only the hook is still on screen.

| Slide | Source | Output |
| --- | --- | --- |
| (gone: `as-test` runs the invoice solution) | `dotnet/src/Orders.Api/Controllers/OrdersController.cs`, `dotnet/tests/Orders.ArchTests/ControllerRules.cs` | `output/arch-test.txt` (`dotnet test`) |
| (gone) | `dotnet/Directory.Build.targets` | `output/msbuild-guard.txt`: add `src/Billing.Infrastructure` as a reference of `Orders.Api`, then `dotnet build src/Orders.Api` |
| (not on screen since the `ladder` sheet was cut) | `PrivateAssets="compile"` on the EF Core package in `Orders.Infrastructure.csproj` | `output/private-assets-build.txt` |
| `hook` | `hook/no-piped-verdicts.mjs` | `output/hook.txt`: the hook run by hand with the JSON Claude Code sends on stdin |

Sources for the later examples, in `more/`. Except where a file is named, their output is on the slides as it was captured and is not saved here.

| Slide | Source |
| --- | --- |
| (not on screen) | `more/tokens/check-tokens.mjs`: fails on hex colours outside the token files |
| (gone: `in-build` runs the invoice solution) | `more/banned-apis/`: `BannedSymbols.txt`, the props, the `.editorconfig` that makes RS0030 an error and `Orders.Api/OrderService.cs`. Output re-run on 7 December 2026 (.NET SDK 11.0.100, help URL trimmed): `output/banned-apis.txt` |
| (gone: `in-build` runs the invoice solution) | `more/nullable/`: nullable warnings as errors, `OrderService.cs` dereferencing a possible null (CS8602) |
| (gone: no migrations sheet) | `more/ci/migrations.yml`: `dotnet ef migrations has-pending-model-changes` in CI |
| (not on screen) | `more/hook/tests-before-done.mjs`: Stop hook that runs `dotnet test` and checks `stop_hook_active` |
| (not on screen) | `more/ci/check-pragmas.mjs`: fails on `#pragma warning disable` without a reason |

`clean.py` strips the absolute path of this folder from build output.

The guard also fires on projects that reach a forbidden project transitively (`Orders.ArchTests` through `Orders.Api`).
