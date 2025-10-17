using TrafficProcessingApi.Repositories.Contracts.Models;

namespace TrafficProcessingApi.Services.Contracts;

public interface ISensorDataService
{
    Task<List<RouteInfo>> GetRoutes(DateTime from, DateTime to, int topN, CancellationToken cancellationToken);
    
    Task<List<string>> GetAllCarId(CancellationToken cancellationToken);

    Task<List<SegmentComparison>> Compare(Interval first, Interval second, CancellationToken cancellationToken);
}