using TrafficProcessingApi.Repositories.Contracts.Models;

namespace TrafficProcessingApi.Repositories.Contracts;

public interface ISensorDataReadRepository
{
    public Task<List<RouteInfo>> GetPopularRoutesOptimizedAsync(DateTime startTime, DateTime endTime, int topN);
}