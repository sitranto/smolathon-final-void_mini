using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.Entities;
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
public class SensorDataController(ISensorDataService sensorDataService,
    IParser<SensorData> parser , ICompanionsService companionsService) : ControllerBase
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
    /// Получить попутчиков указанного ТС из бд
    /// </summary>
    [HttpGet("Companions")]
    [ApiOk(typeof(ICollection<CompanionResult>))]
    public async Task<IActionResult> GetCompanions(string carId, [FromQuery] Filter filter, CancellationToken cancellationToken)
    {
        var result = await companionsService.FindCompanionsAsync(carId,filter, cancellationToken);
        return Ok(result);
    }
    
    /// <summary>
    /// Получить попутчиков указанного ТС из файла
    /// </summary>
    [HttpPost("Companions")]
    [ApiOk(typeof(ICollection<CompanionResult>))]
    [ApiNotFound(typeof(ErrorResponse))]
    [ApiBad]
    public async Task<IActionResult> GetCompanions(IFormFile file,[FromQuery] Filter filter, string carId, CancellationToken cancellationToken)
    {
        var stream = file.OpenReadStream();
        var result = await parser.ParseAsync(stream, cancellationToken);
        var results = await companionsService.FindCompanionsFromCollectionAsync(carId,filter, result, cancellationToken);
        return Ok(results);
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