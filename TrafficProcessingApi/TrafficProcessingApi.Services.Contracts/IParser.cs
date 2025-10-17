namespace TrafficProcessingApi.Services.Contracts;

public interface IParser<TEntity>
{
    public Task<List<TEntity>> ParseAsync(Stream fileStream, CancellationToken cancellationToken);
}