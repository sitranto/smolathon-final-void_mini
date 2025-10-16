using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.Entities;
using TrafficProcessingApi.Services.Contracts;

namespace TrafficProcessingApi.Web.Controllers;

/// <summary>
/// Работа с датчиками на дорогах
/// </summary>
[ApiController]
[Route("[controller]")]
public class SensorController(ISensorService sensorService) : ControllerBase
{
    /// <summary>
    /// Получить все датчики
    /// </summary>
    [HttpGet]
    [ApiOk(typeof(List<Sensor>))]
    public async Task<IActionResult> GetAllSensors(CancellationToken cancellationToken)
    {
        var sensors = await sensorService.GetSensors(cancellationToken);
        return Ok(sensors);
    }
}