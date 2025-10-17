using System.Globalization;
using Microsoft.VisualBasic.FileIO;
using TrafficProcessingApi.Entities;
using TrafficProcessingApi.Repositories.Contracts;
using TrafficProcessingApi.Services.Contracts;
using TrafficProcessingApi.Services.Exceptions;

namespace TrafficProcessingApi.Services;

public class SensorDataLineParser(ISensorService sensorService, ISensorReadRepository sensorReadRepository) : ILineParser<SensorData>, IServicesAnchor
{
    public async Task<SensorData> ParseLineAsync(string line, CancellationToken cancellationToken)
    {
        var parts = line.Split(";");
        
        if (parts.Length != 4)
        {
            throw new ValidationErrorException($"Некорректный формат строки. Ожидается 4 части, получено {parts.Length}");
        }
    
        if (!DateTime.TryParseExact(parts[1], "yyyy-MM-dd HH:mm:ss", CultureInfo.InvariantCulture, DateTimeStyles.None, out var date))
        {
            throw new ValidationErrorException($"Некорректный формат даты: {parts[1]}");
        }

        if (date > DateTime.Today)
        {
            throw new ValidationErrorException("Дата не может быть из будущего");
        }
    
        if (!double.TryParse(parts[3], NumberStyles.Any, CultureInfo.InvariantCulture, out var speed))
        {
            throw new ValidationErrorException($"Некорректный формат скорости: {parts[3]}");
        }

        if (speed <= 0)
        {
            throw new ValidationErrorException($"Скорость не может быть отрицательной");
        }
        
        var result = await sensorReadRepository.GetSensorById(parts[0], cancellationToken);
        if (result is null)
        {
            throw new EntityNotFoundException($"Датчик с идентификатором {parts[0]}");
        }

        var entity = new SensorData
        {
            Time = date,
            CarId = parts[2],
            SensorId = parts[0],
            Speed = (decimal)speed
        };
        
        return entity;
    }
}