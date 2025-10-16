using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Context.Contracts;
using TrafficProcessingApi.Entities.Configuration;
using TrafficProcessingApi.Entities.Contracts;

namespace TrafficProcessingApi.Context;

public class DatabaseContext(DbContextOptions<DatabaseContext> opts) : DbContext(opts), IReader, IWriter, IUnitOfWork
{
    /// <inheritdoc />
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(SensorConfiguration).Assembly);
    }
    
    void IWriter.Add<T>(T entity) => Add(entity);

    void IWriter.Update<T>(T entity) => Update(entity);

    void IWriter.Delete<T>(T entity) => Remove(entity);

    IQueryable<T> IReader.Read<T>() => Set<T>().AsNoTracking();

    async Task IUnitOfWork.SaveChangesAsync(CancellationToken cancellationToken)
    {
        await base.SaveChangesAsync(cancellationToken);
        foreach (var entry in base.ChangeTracker.Entries().ToArray())
        {
            entry.State = EntityState.Detached;
        }
    }
}