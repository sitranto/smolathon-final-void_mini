using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.Entities.Configuration;

public class SegmentConfiguration : IEntityTypeConfiguration<Segment>
{
    public void Configure(EntityTypeBuilder<Segment> builder)
    {
        builder.ToTable("Segment");

        builder.HasOne(x => x.First).WithMany().HasForeignKey(x => x.FirstId);
        builder.HasOne(x => x.Second).WithMany().HasForeignKey(x => x.SecondId);
    }
}