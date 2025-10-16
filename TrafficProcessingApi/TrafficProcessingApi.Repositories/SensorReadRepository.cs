using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Context.Contracts;
using TrafficProcessingApi.Entities;
using TrafficProcessingApi.Repositories.Contracts;

namespace TrafficProcessingApi.Repositories;

public class SensorReadRepository(IReader reader) : ISensorReadRepository, IRepositoriesAnchor
{
    Task<List<Sensor>> ISensorReadRepository.GetAll(CancellationToken cancellationToken)
        => reader.Read<Sensor>().ToListAsync(cancellationToken);
}