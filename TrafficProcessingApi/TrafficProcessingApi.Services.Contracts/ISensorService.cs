using TrafficProcessingApi.Entities;

namespace TrafficProcessingApi.Services.Contracts;

public interface ISensorService
{
    Task<List<Sensor>> GetSensors(CancellationToken cancellationToken);
}