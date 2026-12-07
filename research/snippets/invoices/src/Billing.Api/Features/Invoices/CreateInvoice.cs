namespace Billing.Api.Features.Invoices;

public sealed record CreateInvoice(string TenantId, string CustomerName, decimal Total);

internal sealed class CreateInvoiceHandler(InvoiceService invoices)
    : ICommandHandler<CreateInvoice, Guid>
{
    public Task<Guid> Handle(CreateInvoice cmd, CancellationToken ct) =>
        Task.FromResult(invoices.Issue(cmd.TenantId, new Customer(cmd.CustomerName), cmd.Total).Id);
}
