namespace TrafficProcessingApi.Services.Contracts;

public interface ISensorDataService
{
    public Task<List<string>> GetAllCarId(CancellationToken cancellationToken);
}