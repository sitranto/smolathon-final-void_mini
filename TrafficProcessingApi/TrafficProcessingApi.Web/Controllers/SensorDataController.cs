using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Services.Contracts;

namespace TrafficProcessingApi.Web.Controllers;

/// <summary>
/// Контроллер для работы с данными сенсора
/// </summary>
[ApiController]
[Route("[controller]")]
public class SensorDataController(ISensorDataService sensorDataService) : ControllerBase
{

    /// <summary>
    /// Получить все идентификаторы АВТОМОБИИИИЛЬ
    /// </summary>
    [HttpGet("/cars")]
    public async Task<IActionResult> GetAllCarId(CancellationToken cancellationToken)
    {
        return Ok(await sensorDataService.GetAllCarId(cancellationToken));
    }
}