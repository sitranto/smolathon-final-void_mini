using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.Entities;

public class SensorData : EntityBase
{
    public DateTime Time { get; set; }

    public string CarId { get; set; } = string.Empty;

    public decimal Speed { get; set; }

    public string SensorId { get; set; } = null!;

    public Sensor Sensor { get; set; } = null!;
}