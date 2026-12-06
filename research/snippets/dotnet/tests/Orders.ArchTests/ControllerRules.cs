using NetArchTest.Rules;
using Orders.Api.Controllers;

namespace Orders.ArchTests;

public class ControllerRules
{
    [Fact]
    public void Controllers_no_dependen_de_EF_Core() =>
        Assert.Empty(Types.InAssembly(typeof(OrdersController).Assembly)
            .That().ResideInNamespace("Orders.Api.Controllers")
            .ShouldNot().HaveDependencyOn("Microsoft.EntityFrameworkCore")
            .GetResult().FailingTypeNames ?? []);
}
