using Billing.Api;
using NetArchTest.Rules;

namespace Billing.Tests;

public class HandlerRules
{
    [Fact]
    public void Handlers_are_internal_and_sealed() =>
        Assert.Empty(Types.InAssembly(typeof(ICommandHandler<,>).Assembly)
            .That().ImplementInterface(typeof(ICommandHandler<,>))
            .Should().NotBePublic().And().BeSealed()
            .GetResult().FailingTypeNames ?? []);
}
