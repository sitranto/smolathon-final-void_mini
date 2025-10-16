namespace TrafficProcessingApi.Web.Controllers.Models;

public class SensorApiModel
{
    public string Id { get; set; }

    public decimal Latitude { get; set; }

    public decimal Longitude { get; set; }

    public int SpeedLimit { get; set; }
}