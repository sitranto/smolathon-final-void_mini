using TrafficProcessingApi.Entities;

namespace TrafficProcessingApi.Repositories.Contracts;

public interface ISensorReadRepository
{
    Task<List<Sensor>> GetAll(CancellationToken cancellationToken);
    
    Task<Sensor?> GetSensorById(string sensorId, CancellationToken cancellationToken);
}