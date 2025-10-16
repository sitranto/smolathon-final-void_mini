using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.Entities;

public class Sensor : EntityBase
{
    public string Name { get; set; } = string.Empty;

    public decimal Latitude { get; set; }
    
    public decimal Longitude { get; set; }
    
    public decimal SpeedLimit { get; set; }

    public int Stripes { get; set; }
}