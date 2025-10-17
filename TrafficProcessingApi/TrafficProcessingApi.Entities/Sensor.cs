namespace TrafficProcessingApi.Entities;

public class Sensor
{
    public string Id { get; set; } = string.Empty;

    public decimal Latitude { get; set; }
    
    public decimal Longitude { get; set; }
    
    public int SpeedLimit { get; set; }

    public int Stripes { get; set; }
}