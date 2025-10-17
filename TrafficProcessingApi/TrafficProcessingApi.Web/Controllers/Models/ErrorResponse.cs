namespace TrafficProcessingApi.Web.Controllers.Models;

public class ErrorResponse
{
    public int StatusCode { get; set; }
    
    public string Message { get; set; } = string.Empty;
    
}