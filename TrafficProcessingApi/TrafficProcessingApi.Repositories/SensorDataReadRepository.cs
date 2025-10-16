using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Context.Contracts;
using TrafficProcessingApi.Entities;
using TrafficProcessingApi.Repositories.Contracts;
using TrafficProcessingApi.Repositories.Contracts.Models;

namespace TrafficProcessingApi.Repositories;

public class SensorDataReadRepository(IReader reader) : ISensorDataReadRepository, IRepositoriesAnchor
{
    public Task<List<string>> GetAllCarId(CancellationToken cancellationToken)
    {
        return reader.Read<SensorData>()
            .Select(s => s.CarId)
            .Distinct()
            .ToListAsync(cancellationToken);
    }

    public async Task<List<SensorData>> GetAll(CancellationToken cancellationToken)
    {
        return await reader.Read<SensorData>().ToListAsync(cancellationToken); 
    }

    public async Task<List<RouteInfo>> GetPopularRoutesOptimizedAsync(DateTime startTime, DateTime endTime, int topN)
    {
        var carRoutes = await reader.Read<SensorData>()
            .Where(r => r.Time >= startTime && r.Time <= endTime)
            .GroupBy(r => r.CarId)
            .Select(g => new
            {
                CarNumber = g.Key,
                Route = g.OrderBy(r => r.Time)
                    .Select(r => r.SensorId)
                    .ToList()
            })
            .Where(x => x.Route.Count >= 2)
            .ToListAsync();

        var result = carRoutes
            .GroupBy(x => string.Join("->", x.Route))
            .Select(g => new RouteInfo
            {
                SensorIds = g.First().Route,
                CarIds = g.Select(x => x.CarNumber).ToList()
            })
            .OrderByDescending(r => r.CarCount)
            .Take(topN)
            .ToList();

        return result;
    }   
}