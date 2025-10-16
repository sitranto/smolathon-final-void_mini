using TrafficProcessingApi.Repositories.Contracts.Models;

namespace TrafficProcessingApi.Services.Contracts;

public interface ISensorDataService
{
    Task<List<RouteInfo>> GetRoutes(DateTime from, DateTime to, int topN, CancellationToken cancellationToken);
}