namespace Orders.Api;

public sealed class OrderService
{
    public Order Create(string customer)
    {
        var order = new Order(customer);
        order.CreatedAt =
            DateTime.Now;
        return order;
    }
}

public sealed class Order(string customer)
{
    public string Customer { get; } = customer;
    public DateTime CreatedAt { get; set; }
}
