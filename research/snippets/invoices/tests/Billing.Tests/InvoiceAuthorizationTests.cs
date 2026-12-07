using System.Net;
using Billing.Api;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;

namespace Billing.Tests;

public class InvoiceAuthorizationTests(WebApplicationFactory<Program> factory)
    : IClassFixture<WebApplicationFactory<Program>>
{
    [Fact]
    public async Task TenantA_CannotRead_TenantB_Invoice()
    {
        var invoices = factory.Services.GetRequiredService<InvoiceService>();
        var tenantBInvoice = invoices.Issue("tenant-b", new Customer("Contoso"), 120m);
        var client = factory.CreateClient();
        client.DefaultRequestHeaders.Add("X-Tenant-Id", "tenant-a");

        var response = await client.GetAsync($"/api/invoices/{tenantBInvoice.Id}");

        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
    }
}
