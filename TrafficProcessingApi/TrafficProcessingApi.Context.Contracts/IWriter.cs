namespace TrafficProcessingApi.Context.Contracts;

public interface IWriter
{
    void Add<T>(T entity) where T : class;
    
    void Update<T>(T entity) where T : class;
    
    void Delete<T>(T entity) where T : class;
}