namespace TrafficProcessingApi.Repositories.Contracts.Models;

public class SegmentComparison
{
    public string SensorFrom { get; set; } = string.Empty;

    public string SensorTo { get; set; } = string.Empty;

    public SegmentInfo First { get; set; }

    public SegmentInfo Second { get; set; }
}