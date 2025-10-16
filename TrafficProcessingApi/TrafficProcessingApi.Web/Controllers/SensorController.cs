using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.Services.Contracts;
using TrafficProcessingApi.Web.Controllers.Models;

namespace TrafficProcessingApi.Web.Controllers;

/// <summary>
/// Работа с датчиками на дорогах
/// </summary>
[ApiController]
[Route("[controller]")]
// TODO: ДОБАВИТЬ АВТОРИЗАЦИЮ!!!!!
public class SensorController(ISensorService sensorService, IMapper mapper) : ControllerBase
{
    /// <summary>
    /// Получить все датчики
    /// </summary>
    [HttpGet]
    [ApiOk(typeof(List<SensorApiModel>))]
    public async Task<IActionResult> GetAllSensors(CancellationToken cancellationToken)
    {
        var sensors = await sensorService.GetSensors(cancellationToken);
        return Ok(mapper.Map<List<SensorApiModel>>(sensors));
    }
}