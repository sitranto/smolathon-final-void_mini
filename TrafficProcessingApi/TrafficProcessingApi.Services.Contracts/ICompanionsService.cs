using TrafficProcessingApi.Services.Contracts.Models;

namespace TrafficProcessingApi.Services.Contracts;

public interface ICompanionsService
{
    public Task<List<CompanionResult>> FindCompanionsAsync(string carId, CancellationToken cancellationToken);
}