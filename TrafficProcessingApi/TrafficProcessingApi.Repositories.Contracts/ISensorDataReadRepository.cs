using TrafficProcessingApi.Entities;

using TrafficProcessingApi.Repositories.Contracts.Models;

namespace TrafficProcessingApi.Repositories.Contracts;

public interface ISensorDataReadRepository
{
    public Task<List<string>> GetAllCarId(CancellationToken cancellationToken);
    public Task<List<SensorData>> GetAll(CancellationToken cancellationToken);
    public Task<List<RouteInfo>> GetPopularRoutesOptimizedAsync(DateTime startTime, DateTime endTime, int topN);
}