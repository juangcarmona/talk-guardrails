using Microsoft.EntityFrameworkCore;

namespace Orders.Infrastructure;

public sealed record Order(Guid Id, string Customer);

public sealed class OrdersDbContext(DbContextOptions<OrdersDbContext> options) : DbContext(options)
{
    public DbSet<Order> Orders => Set<Order>();
}

public interface IOrderRepository
{
    Task<Order?> GetById(Guid id);
}
