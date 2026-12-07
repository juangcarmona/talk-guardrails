using Billing.Api;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton(TimeProvider.System);
builder.Services.AddSingleton<InvoiceStore>();
builder.Services.AddSingleton<InvoiceService>();
var app = builder.Build();

app.MapGet("/api/invoices/{id:guid}", (Guid id, HttpRequest request, InvoiceStore store) =>
{
    var tenant = request.Headers["X-Tenant-Id"].ToString();
    var invoice = store.Find(id);
    if (invoice is null) return Results.NotFound();
    if (invoice.TenantId != tenant) return Results.StatusCode(StatusCodes.Status403Forbidden);
    return Results.Ok(invoice);
});

app.Run();

public partial class Program;
