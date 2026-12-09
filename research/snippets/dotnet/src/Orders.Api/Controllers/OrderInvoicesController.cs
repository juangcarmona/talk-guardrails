using Microsoft.AspNetCore.Mvc;

namespace Orders.Api.Controllers;

[ApiController]
[Route("orders/{orderId:int}/invoiced")]
public sealed class OrderInvoicesController(IHttpClientFactory clients) : ControllerBase
{
    [HttpGet]
    public async Task<bool> Get(int orderId, CancellationToken cancellationToken)
    {
        using var billing = clients.CreateClient("Billing");
        return await billing.GetFromJsonAsync<bool>($"/invoices/by-order/{orderId}/exists", cancellationToken);
    }
}
