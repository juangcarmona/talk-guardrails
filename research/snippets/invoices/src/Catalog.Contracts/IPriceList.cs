namespace Catalog.Contracts;

public interface IPriceList
{
    decimal PriceOf(string sku);
}
