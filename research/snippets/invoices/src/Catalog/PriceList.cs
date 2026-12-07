using Catalog.Contracts;

namespace Catalog;

public sealed class PriceList : IPriceList
{
    public decimal PriceOf(string sku) => 10m;
}
