using TrafficProcessingApi.Entities;

namespace TrafficProcessingApi.Services.Contracts;

public interface ISensorService
{
    public Task<List<Sensor>> GetSensors(CancellationToken cancellationToken);
}