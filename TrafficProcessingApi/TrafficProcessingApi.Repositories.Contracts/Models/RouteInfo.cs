namespace TrafficProcessingApi.Repositories.Contracts.Models;

public class RouteInfo
{
    public List<string> Nodes { get; set; } = [];

    public int VehicleCount { get; set; }
    
    public decimal AvgSpeed { get; set; }
    
    public decimal AvgTimeMin { get; set; }
    
    public decimal VehiclesPerHour { get; set; }
}