using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Context.Contracts;
using TrafficProcessingApi.Entities;
using TrafficProcessingApi.Repositories.Contracts;
using TrafficProcessingApi.Repositories.Contracts.Models;
using TrafficProcessingApi.Repositories.Models;

namespace TrafficProcessingApi.Repositories;

public class SensorDataReadRepository(IReader reader) : ISensorDataReadRepository, IRepositoriesAnchor
{
    public async Task<List<RouteInfo>> GetPopularRoutes(DateTime startTime, DateTime endTime, int topN,
        CancellationToken cancellationToken)
    {
        // Получаем данные и группируем по автомобилям
        var carRoutes = await reader.Read<SensorData>()
            .Where(x => x.Time > startTime && x.Time < endTime)
            .Include(x => x.Sensor) // Важно: включаем данные датчика
            .OrderBy(x => x.Time)
            .GroupBy(x => x.CarId)
            .ToListAsync(cancellationToken);

        var routeStatistics = new Dictionary<string, RouteStats>();

        foreach (var carGroup in carRoutes)
        {
            // Упорядочиваем данные по времени для получения маршрута
            var carData = carGroup.OrderBy(x => x.Time).ToList();

            // Создаём ключ маршрута - последовательность датчиков
            var routeKey = string.Join("->", carGroup.Select(x => x.SensorId).Distinct());

            if (!routeStatistics.ContainsKey(routeKey))
            {
                routeStatistics[routeKey] = new RouteStats
                {
                    Nodes = carGroup.Select(x => x.SensorId).Distinct().ToList(),
                    TotalSpeed = 0,
                    TotalTimeMinutes = 0,
                    VehicleCount = 0,
                    FirstDetection = carGroup.Min(x => x.Time),
                    LastDetection = carGroup.Max(x => x.Time)
                };
            }

            var stats = routeStatistics[routeKey];
            stats.VehicleCount++;
            stats.TotalSpeed += carGroup.Average(x => x.Speed);

            // Рассчитываем время прохождения маршрута
            var routeTime = (carData.Last().Time - carData.First().Time).TotalMinutes;
            stats.TotalTimeMinutes += (decimal)routeTime;
        }

        // Преобразуем статистику в RouteInfo
        var totalHours = (endTime - startTime).TotalHours;

        var result = routeStatistics.Select(kvp =>
            {
                var stats = kvp.Value;
                var avgSpeed = stats.TotalSpeed / stats.VehicleCount;
                var avgTime = stats.TotalTimeMinutes / stats.VehicleCount;
                var vehiclesPerHour = stats.VehicleCount / (decimal)totalHours;

                return new RouteInfo
                {
                    Nodes = stats.Nodes,
                    VehicleCount = stats.VehicleCount,
                    AvgSpeed = avgSpeed,
                    AvgTimeMin = avgTime,
                    VehiclesPerHour = vehiclesPerHour
                };
            })
            .OrderByDescending(x => x.VehicleCount) // Сортируем по количеству автомобилей
            .ThenByDescending(x => x.AvgTimeMin) // Затем по времени прохождения
            .Take(topN)
            .ToList();

        return result;
    }
    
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