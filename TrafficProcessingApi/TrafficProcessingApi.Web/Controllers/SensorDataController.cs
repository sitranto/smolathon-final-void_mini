using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.Repositories.Contracts.Models;
using TrafficProcessingApi.Services.Contracts;
using TrafficProcessingApi.Services.Contracts.Models;
using TrafficProcessingApi.Web.Controllers.Models;

namespace TrafficProcessingApi.Web.Controllers;

/// <summary>
/// Контроллер для работы с данными сенсора
/// </summary>
[ApiController]
[Route("[controller]")]
public class SensorDataController(ISensorDataService sensorDataService, ICompanionsService companionsService) : ControllerBase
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
    [HttpGet("Companions")]
    [ApiOk(typeof(ICollection<CompanionResult>))]
    public async Task<IActionResult> GetCompanions(string carId, CancellationToken cancellationToken)
    {
        var result = await companionsService.FindCompanionsAsync(carId, cancellationToken);
        return Ok(result);
    }

    /// <summary>
    /// Сравнить маршруты по двум временным интервалам
    /// </summary>
    [HttpPost("Compare")]
    [ApiOk(typeof(List<SegmentComparison>))]
    public async Task<IActionResult> Compare(CompareRequest request, CancellationToken cancellationToken)
    {
        return Ok(await sensorDataService.Compare(request.First, request.Second, cancellationToken));
    }
}