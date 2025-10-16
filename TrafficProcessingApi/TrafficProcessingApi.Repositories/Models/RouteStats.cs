namespace TrafficProcessingApi.Repositories.Models;

/// <summary>
/// Вспомогательный класс для сбора статистики
/// </summary> 
public class RouteStats
{
    public List<string> Nodes { get; set; } = new();
    public decimal TotalSpeed { get; set; }
    public decimal TotalTimeMinutes { get; set; }
    public int VehicleCount { get; set; }
    public DateTime FirstDetection { get; set; }
    public DateTime LastDetection { get; set; }
}
