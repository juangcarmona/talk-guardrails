namespace Orders.Api.Commands;

internal sealed class SubmitOrderHandler : ICommandHandler<Guid>
{
    public void Handle(Guid command) => ArgumentOutOfRangeException.ThrowIfEqual(command, Guid.Empty);
}
