using TrafficProcessingApi.Entities;

using TrafficProcessingApi.Repositories.Contracts.Models;

namespace TrafficProcessingApi.Repositories.Contracts;

public interface ISensorDataReadRepository
{
    Task<List<string>> GetAllCarId(CancellationToken cancellationToken);
    
    Task<List<SensorData>> GetAll(CancellationToken cancellationToken);
    
    Task<List<RouteInfo>> GetPopularRoutes(DateTime startTime, DateTime endTime, int topN, CancellationToken cancellationToken);

    Task<List<SegmentComparison>> GetComparison(Interval first, Interval second, CancellationToken cancellationToken);
}