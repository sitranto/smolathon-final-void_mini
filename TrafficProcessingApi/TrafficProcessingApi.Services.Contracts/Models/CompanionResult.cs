namespace TrafficProcessingApi.Services.Contracts.Models;

public class CompanionResult
{
    public string TargetCarId { get; set; } = string.Empty;
    public string CompanionCarId { get; set; } = string.Empty;
    public int MatchedNodesCount { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
    public int Duration => (EndTime - StartTime).Minutes;
    public List<string> MatchedSensorIds { get; set; } = new();
}