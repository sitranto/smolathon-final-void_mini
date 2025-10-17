using TrafficProcessingApi.Entities;
using TrafficProcessingApi.Services.Contracts;
using TrafficProcessingApi.Services.Exceptions;

namespace TrafficProcessingApi.Services;

public class SensorDataParser(ILineParser<SensorData> lineParser) : IParser<SensorData>, IServicesAnchor
{
    public async Task<List<SensorData>> ParseAsync(Stream fileStream, CancellationToken cancellationToken)
    {
        if (fileStream == null || fileStream.Length == 0)
        {
            throw new FileIsEmptyException("Файл пуст");
        }
        using var reader = new StreamReader(fileStream);
        var sensorDataList = new List<SensorData>();

        reader.ReadLine();
        while (!reader.EndOfStream)
        {
            var line = await reader.ReadLineAsync(cancellationToken);

            if (string.IsNullOrEmpty(line))
            {
                throw new FileIsEmptyException("Строка пуста");
            }
            sensorDataList.Add(await lineParser.ParseLineAsync(line, cancellationToken));
            
            
        }
        
        return sensorDataList;
    }
}