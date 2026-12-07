namespace Billing.Api;

public sealed class InvoiceService(InvoiceStore store, TimeProvider clock)
{
    public Invoice Issue(string tenantId, Customer customer, decimal total)
    {
        var invoice = new Invoice(Guid.NewGuid(), tenantId, customer, total, clock.GetUtcNow());
        store.Add(invoice);
        return invoice;
    }

    public bool IsOverdue(Invoice invoice) => clock.GetUtcNow() > invoice.IssuedAt.AddDays(30);

    public string CustomerName(Guid id)
    {
        var invoice = store.Find(id);
        return invoice?.Customer?.Name ?? "";
    }
}
