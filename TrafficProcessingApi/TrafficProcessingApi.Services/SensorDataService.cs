using TrafficProcessingApi.Repositories.Contracts;
using TrafficProcessingApi.Repositories.Contracts.Models;
using TrafficProcessingApi.Services.Contracts;

namespace TrafficProcessingApi.Services;

public class SensorDataService(ISensorDataReadRepository sensorDataReadRepository) : ISensorDataService, IServicesAnchor
{
    public async Task<List<RouteInfo>> GetRoutes(DateTime from, DateTime to, int topN, CancellationToken cancellationToken)
    {
        var routes = await sensorDataReadRepository.GetPopularRoutes(from, to, topN, cancellationToken);

        return routes;
    }
    
    public async Task<List<string>> GetAllCarId(CancellationToken cancellationToken)
    {
        return await sensorDataReadRepository.GetAllCarId(cancellationToken);
    }
}