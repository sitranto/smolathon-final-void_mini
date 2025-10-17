using TrafficProcessingApi.Entities;
using TrafficProcessingApi.Repositories.Contracts;
using TrafficProcessingApi.Services.Contracts;
using TrafficProcessingApi.Services.Contracts.Models;
using TrafficProcessingApi.Web.Controllers.Models;

namespace TrafficProcessingApi.Services;

public class CompanionService(ISensorDataReadRepository sensorDataReadRepository) : ICompanionsService, IServicesAnchor
{
    public async Task<List<CompanionResult>> FindCompanionsAsync(string carId, Filter filter, CancellationToken cancellationToken)
    {
        var result =  await GetCompanion(carId,filter,null, cancellationToken);
        return result;
    }

    public async Task<List<CompanionResult>> FindCompanionsFromCollectionAsync(string carId, Filter filter, List<SensorData> sensorDataList, CancellationToken cancellationToken)
    {
        var result =  await GetCompanion(carId, filter,sensorDataList, cancellationToken);
        return result;
    }

    private async Task<List<CompanionResult>> GetCompanion(string carId, Filter filter, List<SensorData>? sensorDataList,
        CancellationToken cancellationToken)
    {
        //ar minMatchedNodes = 3;
        var maxTimeDiff = new TimeSpan(10,0,0);

        if (sensorDataList is null)
        {
            sensorDataList = await sensorDataReadRepository.GetAll(cancellationToken);
        }

        var results = new List<CompanionResult>();

        var targetTrack = sensorDataList
            .Where(d => d.CarId == carId)
            .OrderBy(d => d.Time)
            .ToList();

        if (!targetTrack.Any())
            return results;

        var carGroups = sensorDataList
            .Where(d => d.CarId != carId)
            .GroupBy(d => d.CarId);

        foreach (var group in carGroups)
        {
            var companionTrack = group.OrderBy(d => d.Time).ToList();
            var matchedSensors = new List<string>();
            DateTime? start = null;
            DateTime? end = null;

            foreach (var targetPoint in targetTrack)
            {
                var sameSensor = companionTrack.FirstOrDefault(c =>
                    c.SensorId == targetPoint.SensorId &&
                    Math.Abs((c.Time - targetPoint.Time).TotalSeconds) <= maxTimeDiff.TotalSeconds);

                if (sameSensor != null)
                {
                    if (start == null)
                        start = targetPoint.Time;

                    end = targetPoint.Time;
                    matchedSensors.Add(targetPoint.SensorId);
                }
            }
            var list = matchedSensors.Distinct().ToList();
            
            if (list.Count >= 2 && start.HasValue && end.HasValue)
            {
                results.Add(new CompanionResult
                {
                    TargetCarId = carId,
                    CompanionCarId = group.Key,
                    MatchedNodesCount = list.Count,
                    StartTime = start.Value,
                    EndTime = end.Value,
                    MatchedSensorIds = list
                });
            }
        }

        if (filter.durationMin is not null)
        {
            results = results.Where(x => x.Duration >= filter.durationMin).ToList();
        }

        if (filter.CountNodeMin is not null)
        {
            results = results.Where(x => x.MatchedNodesCount >= filter.CountNodeMin).ToList();
        }

        return results
            .OrderByDescending(r => r.MatchedNodesCount)
            .ThenByDescending(r => r.Duration)
            .ToList();
    }
}