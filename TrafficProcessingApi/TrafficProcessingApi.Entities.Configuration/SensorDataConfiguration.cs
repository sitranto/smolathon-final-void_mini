using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.Entities.Contracts;

public class SensorDataConfiguration : IEntityTypeConfiguration<SensorData>
{
    public void Configure(EntityTypeBuilder<SensorData> builder)
    {
        builder.ToTable("SensorData");
        
        builder
            .HasIndex(x => x.CarId)
            .IsUnique();

        builder
            .HasOne<Sensor>(x => x.Sensor)
            .WithMany()
            .HasForeignKey(x => x.SensorId);
    }
}