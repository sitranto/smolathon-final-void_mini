using TrafficProcessingApi.Entities;
using TrafficProcessingApi.Repositories.Contracts;
using TrafficProcessingApi.Services.Contracts;

namespace TrafficProcessingApi.Services;

public class SensorService(ISensorReadRepository sensorReadRepository) : ISensorService, IServicesAnchor
{
    async Task<List<Sensor>> ISensorService.GetSensors(CancellationToken cancellationToken)
    {
        var sensors = await sensorReadRepository.GetAll(cancellationToken);

        return sensors;
    }
}