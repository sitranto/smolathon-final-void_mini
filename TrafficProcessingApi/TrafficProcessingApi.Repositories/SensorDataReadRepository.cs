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
            .Include(x => x.Sensor)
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

    public async Task<List<SegmentComparison>> GetComparison(Interval first, Interval second, CancellationToken cancellationToken)
    {
        // Загружаем допустимые сегменты дорог
        var validSegments = await reader.Read<Segment>()
            .Include(s => s.First)
            .Include(s => s.Second)
            .Select(s => new { s.FirstId, s.SecondId })
            .ToListAsync(cancellationToken);

        var validSegmentSet = new HashSet<(string FirstId, string SecondId)>();
        foreach (var segment in validSegments)
        {
            // Добавляем прямое направление
            validSegmentSet.Add((segment.FirstId, segment.SecondId));
            // Добавляем обратное направление
            validSegmentSet.Add((segment.SecondId, segment.FirstId));
        }

        var readings = await reader.Read<SensorData>()
            .Include(x => x.Sensor)
            .Where(x => (x.Time > first.From && x.Time < first.To) || 
                        (x.Time > second.From && x.Time < second.To))
            .OrderBy(x => x.CarId)
            .ThenBy(x => x.Time)
            .ToListAsync(cancellationToken);

        // Разделяем данные по двум интервалам
        var firstIntervalData = readings.Where(x => x.Time > first.From && x.Time < first.To).ToList();
        var secondIntervalData = readings.Where(x => x.Time > second.From && x.Time < second.To).ToList();

        // Строим статистику для каждого интервала с проверкой валидности сегментов
        var firstStats = BuildSegmentsStatistics(firstIntervalData, validSegmentSet);
        var secondStats = BuildSegmentsStatistics(secondIntervalData, validSegmentSet);

        // Объединяем результаты по общим сегментам
        var result = new List<SegmentComparison>();
    
        var allSegments = firstStats.Keys.Union(secondStats.Keys);
    
        foreach (var segment in allSegments)
        {
            var firstInfo = firstStats.ContainsKey(segment) 
                ? firstStats[segment] 
                : new SegmentInfo(); // Пустая статистика
            
            var secondInfo = secondStats.ContainsKey(segment) 
                ? secondStats[segment] 
                : new SegmentInfo(); // Пустая статистика

            result.Add(new SegmentComparison
            {
                SensorFrom = segment.SensorFrom,
                SensorTo = segment.SensorTo,
                First = firstInfo,
                Second = secondInfo
            });
        }

        return result;
    }

    private Dictionary<(string SensorFrom, string SensorTo), SegmentInfo> BuildSegmentsStatistics(
        List<SensorData> data, 
        HashSet<(string FirstId, string SecondId)> validSegments)
    {
        var segments = new Dictionary<(string SensorFrom, string SensorTo), (int Count, decimal TotalSpeed)>();

        // Группируем по автомобилям и строим маршруты
        var byCar = data.GroupBy(x => x.CarId);
    
        foreach (var carGroup in byCar)
        {
            var orderedReadings = carGroup.OrderBy(x => x.Time).ToList();
        
            // Обрабатываем последовательные пары датчиков как сегменты
            for (int i = 0; i < orderedReadings.Count - 1; i++)
            {
                var from = orderedReadings[i];
                var to = orderedReadings[i + 1];
            
                var segmentKey = (from.SensorId, to.SensorId);
            
                // Проверяем, существует ли такой сегмент дороги
                if (!validSegments.Contains(segmentKey))
                {
                    continue; // Пропускаем невалидные сегменты
                }
            
                var averageSpeedOnSegment = (from.Speed + to.Speed) / 2;
            
                if (!segments.ContainsKey(segmentKey))
                {
                    segments[segmentKey] = (0, 0);
                }
            
                var current = segments[segmentKey];
                segments[segmentKey] = (current.Count + 1, current.TotalSpeed + averageSpeedOnSegment);
            }
        }

        // Преобразуем в SegmentInfo
        return segments.ToDictionary(
            kvp => kvp.Key,
            kvp => new SegmentInfo
            {
                CarsCount = kvp.Value.Count,
                AverageSpeed = kvp.Value.Count > 0 ? kvp.Value.TotalSpeed / kvp.Value.Count : 0
            });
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
}