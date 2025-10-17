namespace TrafficProcessingApi.Services.Contracts;

public interface ILineParser<TEntity>
{
    public Task<TEntity> ParseLineAsync(string line, CancellationToken cancellationToken);
}