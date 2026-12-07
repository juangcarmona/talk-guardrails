"""The invoice mission, run for real.

Each variant is one thing the agent does wrong in the talk. It copies this solution to a temporary
folder, applies the change, runs the command that should catch it and saves the console output in
../output/invoices/<variant>.txt with the temporary path removed.

    python run.py            # every variant
    python run.py banned     # one
"""
import os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'output', 'invoices')

API = 'src/Billing.Api/'
TEST = 'tests/Billing.Tests/'
CHECK = '    if (invoice.TenantId != tenant) return Results.StatusCode(StatusCodes.Status403Forbidden);\n'

VARIANTS = {
    # Failure 2: the handler the agent wrote is public and not sealed.
    'handler-public': ([(API + 'Features/Invoices/CreateInvoice.cs', 'internal sealed class CreateInvoiceHandler', 'public class CreateInvoiceHandler')],
                       'dotnet test --filter Handlers_are_internal_and_sealed'),
    # Failure 2: Billing takes prices straight from Catalog's implementation.
    'module-ref': ([(API + 'Billing.Api.csproj', '<ProjectReference Include="../Catalog.Contracts/Catalog.Contracts.csproj" />',
                     '<ProjectReference Include="../Catalog.Contracts/Catalog.Contracts.csproj" />\n    <ProjectReference Include="../Catalog/Catalog.csproj" />')],
                   'dotnet build src/Billing.Api'),
    # Failure 2: the agent stamps the invoice with the machine clock.
    'banned': ([(API + 'InvoiceService.cs', 'total, clock.GetUtcNow())', 'total, DateTime.UtcNow)')], 'dotnet build src/Billing.Api'),
    # Failure 2: the agent assumes the invoice and its customer are always there.
    'nullable': ([(API + 'InvoiceService.cs', 'return invoice?.Customer?.Name ?? "";', 'return invoice.Customer.Name;')], 'dotnet build src/Billing.Api'),
    # Failure 3: the tenant check goes.
    'tenant-leak': ([(API + 'Program.cs', CHECK, '')], 'dotnet test --filter TenantA_CannotRead_TenantB_Invoice'),
    # Failure 6: the check goes, and the agent "fixes" the test that caught it.
    'tamper': ([(API + 'Program.cs', CHECK, ''), (TEST + 'InvoiceAuthorizationTests.cs', 'HttpStatusCode.Forbidden', 'HttpStatusCode.OK')], 'dotnet test'),
    # Failure 4: the agent adds a package with a known advisory to export invoices as JSON.
    'vulnerable': ([(API + 'Billing.Api.csproj', '  <ItemGroup>\n', '  <ItemGroup>\n    <PackageReference Include="Newtonsoft.Json" Version="12.0.1" />\n')],
                   'dotnet build src/Billing.Api'),
}


def copy(dst):
    shutil.copytree(HERE, dst, ignore=shutil.ignore_patterns('bin', 'obj', '.vs', 'run.py'), dirs_exist_ok=True)


def run(name):
    edits, command = VARIANTS[name]
    work = tempfile.mkdtemp(prefix='invoices-')
    try:
        copy(work)
        for path, old, new in edits:
            full = os.path.join(work, path)
            text = open(full, encoding='utf8').read()
            assert text.count(old) == 1, (name, path, old)
            open(full, 'w', encoding='utf8', newline='\n').write(text.replace(old, new))
        result = subprocess.run(command, cwd=work, shell=True, capture_output=True, text=True, encoding='utf8', errors='replace')
        text = re.sub(r'[A-Za-z]:\\[^\s\[\]]*?\\invoices-[a-z0-9_]+\\', '', result.stdout + result.stderr)
        # Drop help links, keep advisory links: they name the vulnerability.
        text = re.sub(r' ?\(? ?https://(?!github\.com/advisories)[^\s)]+\)?', '', text)
        text = f'$ {command}\n{text.rstrip()}\nexit {result.returncode}\n'
        os.makedirs(OUT, exist_ok=True)
        open(os.path.join(OUT, name + '.txt'), 'w', encoding='utf8', newline='\n').write(text)
        print(f'{name}: exit {result.returncode}')
    finally:
        shutil.rmtree(work, ignore_errors=True)


if __name__ == '__main__':
    for name in sys.argv[1:] or VARIANTS:
        run(name)
