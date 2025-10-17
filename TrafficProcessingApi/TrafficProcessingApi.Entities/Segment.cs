using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.Entities;

public class Segment : EntityBase
{
    public string FirstId { get; set; }

    public Sensor First { get; set; }

    public string SecondId { get; set; }

    public Sensor Second { get; set; }
}