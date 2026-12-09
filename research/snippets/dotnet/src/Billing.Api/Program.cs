using Billing.Infrastructure;

var app = WebApplication.CreateBuilder(args).Build();
app.MapGet("/invoices/by-order/{orderId:int}/exists", (int orderId) => InvoiceStore.ExistsForOrder(orderId));
await app.RunAsync();
