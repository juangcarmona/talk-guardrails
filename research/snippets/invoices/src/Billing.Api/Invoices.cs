namespace Billing.Api;

public sealed record Customer(string Name);

public sealed record Invoice(Guid Id, string TenantId, Customer? Customer, decimal Total, DateTimeOffset IssuedAt);

public sealed class InvoiceStore
{
    private readonly Dictionary<Guid, Invoice> _invoices = [];

    public void Add(Invoice invoice) => _invoices[invoice.Id] = invoice;

    public Invoice? Find(Guid id) => _invoices.GetValueOrDefault(id);
}
