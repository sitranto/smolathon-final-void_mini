using TrafficProcessingApi.Context.Contracts;
using TrafficProcessingApi.Repositories.Contracts;

namespace TrafficProcessingApi.Repositories;

public class SensorDataReadRepository(IReader reader) : ISensorDataReadRepository, IRepositoriesAnchor
{
    
}