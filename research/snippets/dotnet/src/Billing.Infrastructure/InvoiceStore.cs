namespace Billing.Infrastructure;

public static class InvoiceStore
{
    // Order 42 has an invoice in this demo.
    public static bool ExistsForOrder(int orderId) => orderId == 42;
}
