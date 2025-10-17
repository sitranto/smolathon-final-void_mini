using System.Text.Json;
using TrafficProcessingApi.Services.Exceptions;
using TrafficProcessingApi.Web.Controllers.Models;

namespace TrafficProcessingApi.Web.Middleware;

public class ExceptionMiddleware(RequestDelegate next)
{
    private readonly RequestDelegate _next = next;
    
    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch(Exception ex)
        {
            context.Response.ContentType = "application/json";
            
            var response = context.Response;
            var error = new ErrorResponse();

            switch (ex)
            {
                case FileIsEmptyException fileIsEmpty:
                    response.StatusCode = StatusCodes.Status400BadRequest;
                    error.Message = fileIsEmpty.Message;
                    break;
                
                case ValidationErrorException fileIsEmpty:
                    response.StatusCode = StatusCodes.Status400BadRequest;
                    error.Message = fileIsEmpty.Message;
                    break;
                
                case EntityNotFoundException fileIsEmpty:
                    response.StatusCode = StatusCodes.Status404NotFound;
                    error.Message = fileIsEmpty.Message;
                    break;

                default:
                    response.StatusCode = StatusCodes.Status500InternalServerError;
                    error.Message = "Server error: ";
                    error.Message += ex.Message;
                    break;
            }
            error.StatusCode = response.StatusCode;
            
            var json = JsonSerializer.Serialize(error);
            await context.Response.WriteAsync(json);
        }
    }
}