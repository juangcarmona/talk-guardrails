using Orders.Infrastructure;

namespace Orders.Api;

public sealed class OrderService(IOrderRepository orders)
{
    public async Task<string> CustomerOf(Guid id)
    {
        var order = await orders.GetById(id);
        return order.Customer;
    }
}
