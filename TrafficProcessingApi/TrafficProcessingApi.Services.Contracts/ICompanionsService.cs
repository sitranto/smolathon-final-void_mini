using TrafficProcessingApi.Entities;
using TrafficProcessingApi.Services.Contracts.Models;

namespace TrafficProcessingApi.Services.Contracts;

public interface ICompanionsService
{
    public Task<List<CompanionResult>> FindCompanionsAsync(string carId, CancellationToken cancellationToken);
    public Task<List<CompanionResult>> FindCompanionsFromCollectionAsync(string carId, List<SensorData> sensorDataList, CancellationToken cancellationToken);
}