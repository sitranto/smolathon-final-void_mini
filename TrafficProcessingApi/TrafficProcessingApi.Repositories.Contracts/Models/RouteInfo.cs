namespace TrafficProcessingApi.Repositories.Contracts.Models;

public class RouteInfo
{
    public List<string> CarIds { get; set; }

    public List<string> SensorIds { get; set; }

    public int CarCount { get; set; }
}