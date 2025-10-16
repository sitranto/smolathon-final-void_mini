using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.Repositories.Contracts.Models;
using TrafficProcessingApi.Services.Contracts;
using TrafficProcessingApi.Services.Contracts.Models;

namespace TrafficProcessingApi.Web.Controllers;

/// <summary>
/// Контроллер для работы с данными сенсора
/// </summary>
[ApiController]
[Route("[controller]")]
public class SensorDataController(ISensorDataService sensorDataService) : ControllerBase
{
    /// <summary>
    /// Получить n самых жареных маршрутов
    /// </summary>
    [HttpGet("Routes")]
    [ApiOk(typeof(List<RouteInfo>))]
    public async Task<IActionResult> GetRoutes(DateTime from, DateTime to, int topN, CancellationToken cancellationToken)
    {
        var routes = await sensorDataService.GetRoutes(from, to, topN, cancellationToken);

        return Ok(routes);
    }
    
    /// <summary>
    /// Получить все идентификаторы АВТОМОБИИИИЛЬ
    /// </summary>
    [ApiOk(typeof(ICollection<string>))]
    [HttpGet("Cars")]
    public async Task<IActionResult> GetAllCarId(CancellationToken cancellationToken)
    {
        return Ok(await sensorDataService.GetAllCarId(cancellationToken));
    }
    
    /// <summary>
    /// Получить попутчиков указанного ТС
    /// </summary>
    [HttpGet]
    [ApiOk(typeof(ICollection<CompanionResult>))]
    public async Task<IActionResult> GetСompanions(string carId, CancellationToken cancellationToken)
    {
        var result = await companionsService.FindCompanionsAsync(carId, cancellationToken);
        return Ok(result);
    }

}