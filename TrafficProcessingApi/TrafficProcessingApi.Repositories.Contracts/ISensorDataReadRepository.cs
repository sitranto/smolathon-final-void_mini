
using TrafficProcessingApi.Repositories.Contracts.Models;

namespace TrafficProcessingApi.Repositories.Contracts;

public interface ISensorDataReadRepository
{
    public Task<List<string>> GetAllCarId(CancellationToken cancellationToken);
    
    public Task<List<RouteInfo>> GetPopularRoutes(DateTime startTime, DateTime endTime, int topN, CancellationToken cancellationToken);
}