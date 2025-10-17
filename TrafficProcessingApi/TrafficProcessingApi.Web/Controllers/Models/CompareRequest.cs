using TrafficProcessingApi.Repositories.Contracts.Models;

namespace TrafficProcessingApi.Web.Controllers.Models;

public class CompareRequest
{
    public Interval First { get; set; }

    public Interval Second { get; set; }
}