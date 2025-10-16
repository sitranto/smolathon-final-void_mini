using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.Repositories.Contracts.Models;
using TrafficProcessingApi.Services.Contracts;

namespace TrafficProcessingApi.Web.Controllers;

/// <summary>
/// Работа с данными с датчиков
/// </summary>
[ApiController]
[Route("[controller]")]
public class SensorDataController(ISensorDataService sensorDataService) : ControllerBase
{
    /// <summary>
    /// Получить n самых жареных маршрутов
    /// </summary>
    [HttpGet("routes")]
    [ApiOk(typeof(List<RouteInfo>))]
    public async Task<IActionResult> GetRoutes(DateTime from, DateTime to, int topN, CancellationToken cancellationToken)
    {
        var routes = await sensorDataService.GetRoutes(from, to, topN, cancellationToken);

        return Ok(routes);
    }
    
    /// <summary>
    /// Получить все идентификаторы АВТОМОБИИИИЛЬ
    /// </summary>
    [HttpGet("/cars")]
    public async Task<IActionResult> GetAllCarId(CancellationToken cancellationToken)
    {
        return Ok(await sensorDataService.GetAllCarId(cancellationToken));
    }
}