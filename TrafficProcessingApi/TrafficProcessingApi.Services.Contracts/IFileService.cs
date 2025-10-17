namespace TrafficProcessingApi.Services.Contracts;

public interface IFileService
{
    public Task Load(Stream fileStream, CancellationToken cancellationToken);
}