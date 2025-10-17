using TrafficProcessingApi.Repositories.Contracts;
using TrafficProcessingApi.Repositories.Contracts.Models;
using TrafficProcessingApi.Services.Contracts;

namespace TrafficProcessingApi.Services;

public class SensorDataService(ISensorDataReadRepository sensorDataReadRepository) : ISensorDataService, IServicesAnchor
{
    public async Task<List<RouteInfo>> GetRoutes(DateTime from, DateTime to, int topN, CancellationToken cancellationToken)
    {
        var routes = await sensorDataReadRepository.GetPopularRoutes(from, to, topN, cancellationToken);
        
        routes.ForEach(x =>
        {
            x.AvgSpeed = Math.Round(x.AvgSpeed, 2);
            x.AvgTimeMin = Math.Round(x.AvgTimeMin, 2);
            x.VehiclesPerHour = Math.Round(x.VehiclesPerHour, 2);
        });

        return routes;
    }
    
    public async Task<List<string>> GetAllCarId(CancellationToken cancellationToken)
    {
        return await sensorDataReadRepository.GetAllCarId(cancellationToken);
    }

    public async Task<List<SegmentComparison>> Compare(Interval first, Interval second, CancellationToken cancellationToken)
    {
        var comparison = await sensorDataReadRepository.GetComparison(first, second, cancellationToken);
        comparison.ForEach(x =>
        {
            x.First.AverageSpeed = Math.Round(x.First.AverageSpeed, 2);
            x.Second.AverageSpeed = Math.Round(x.Second.AverageSpeed, 2);
        });
        return comparison;
    }
}