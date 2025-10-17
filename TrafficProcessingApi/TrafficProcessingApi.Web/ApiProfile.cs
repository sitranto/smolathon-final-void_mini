using AutoMapper;
using TrafficProcessingApi.Entities;
using TrafficProcessingApi.Web.Controllers.Models;

namespace TrafficProcessingApi.Web;

public class ApiProfile : Profile
{
    public ApiProfile()
    {
        CreateMap<Sensor, SensorApiModel>();
    }
}