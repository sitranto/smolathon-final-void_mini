using TrafficProcessingApi.Entities;
using TrafficProcessingApi.Services.Contracts.Models;
using TrafficProcessingApi.Web.Controllers.Models;

namespace TrafficProcessingApi.Services.Contracts;

public interface ICompanionsService
{
    public Task<List<CompanionResult>> FindCompanionsAsync(string carId, Filter filter, CancellationToken cancellationToken);
    public Task<List<CompanionResult>> FindCompanionsFromCollectionAsync(string carId, Filter filter, List<SensorData> sensorDataList, CancellationToken cancellationToken);
}
