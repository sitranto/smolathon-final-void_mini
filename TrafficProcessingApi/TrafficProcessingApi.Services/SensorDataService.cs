using TrafficProcessingApi.Repositories.Contracts;
using TrafficProcessingApi.Services.Contracts;

namespace TrafficProcessingApi.Services;

public class SensorDataService(ISensorDataReadRepository sensorDataReadRepository) : ISensorDataService, IServicesAnchor
{
    public async Task<List<string>> GetAllCarId(CancellationToken cancellationToken)
    {
        return await sensorDataReadRepository.GetAllCarId(cancellationToken);
    }
}