using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.Services.Contracts;
using TrafficProcessingApi.Services.Contracts.Models;

namespace TrafficProcessingApi.Web.Controllers;

/// <summary>
/// Контроллер для работы с данными сенсора
/// </summary>
[ApiController]
[Route("[controller]")]
public class SensorDataController(ISensorDataService sensorDataService, ICompanionsService companionsService) : ControllerBase
{

    /// <summary>
    /// Получить все идентификаторы АВТОМОБИИИИЛЬ
    /// </summary>
    [HttpGet("/cars")]
    [ApiOk(typeof(ICollection<string>))]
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