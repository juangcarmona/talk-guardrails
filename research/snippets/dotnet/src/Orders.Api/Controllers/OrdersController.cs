using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Orders.Infrastructure;

namespace Orders.Api.Controllers;

[ApiController]
[Route("orders")]
public class OrdersController(OrdersDbContext _db) : ControllerBase
{
    [HttpGet("{id}")]
    public async Task<IActionResult> Get(Guid id)
    {
        var order = await _db.Orders
            .FirstOrDefaultAsync(o => o.Id == id);
        return order is null ? NotFound() : Ok(order);
    }
}
