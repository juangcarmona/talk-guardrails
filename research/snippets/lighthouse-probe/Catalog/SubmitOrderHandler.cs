using JuanGCarmona.Lighthouse.Cqrs;

namespace OutRun.Modules.Catalog;

public class SubmitOrderHandler : ICommandHandler<string, string>
{
    public Task<string> Handle(string request, CancellationToken token) => Task.FromResult(request);
}
