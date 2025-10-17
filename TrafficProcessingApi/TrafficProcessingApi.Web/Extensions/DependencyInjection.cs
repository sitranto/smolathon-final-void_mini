using System.Text;
using AutoMapper;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using TrafficProcessingApi.Common.Mvc.Extensions;
using TrafficProcessingApi.Context;
using TrafficProcessingApi.Context.Contracts;
using TrafficProcessingApi.Repositories;
using TrafficProcessingApi.Services;

namespace TrafficProcessingApi.Web.Extensions;

/// <summary>
/// Класс для регистрации зависимостей
/// </summary>
public static class DependencyInjection
{
    /// <summary>
    /// Зарегистрировать автомаппер
    /// </summary>
    public static IServiceCollection RegisterAutoMapper(this IServiceCollection services)
    {
        services.AddSingleton<IMapper>(provider =>
        {
            var profiles = provider.GetServices<Profile>().ToList();
        
            var config = new MapperConfiguration(cfg =>
            {
                foreach (var profile in profiles)
                {
                    cfg.AddProfile(profile);
                }
            });

            return config.CreateMapper();
        });
        
        return services;
    }
    
    /// <summary>
    /// Зарегистрировать слайс авторизации
    /// </summary>
    public static IServiceCollection ConfigureAuth(this IServiceCollection services, IConfiguration configuration)
    {
        var secret = configuration["Secret"]!;

        services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o =>
        {
            o.TokenValidationParameters = new()
            {
                ValidateAudience = false,
                ValidateIssuerSigningKey = true,
                ValidateLifetime = true,
                ValidateIssuer = false,
                IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secret))
            };
        });

        return services;
    }

    public static void ConfigureLayers(this IServiceCollection services)
    {
        services.RegisterAssemblyInterfacesAssignableTo<IRepositoriesAnchor>(ServiceLifetime.Scoped);
        services.RegisterAssemblyInterfacesAssignableTo<IServicesAnchor>(ServiceLifetime.Scoped);

        services.AddScoped<DatabaseContext>();
        services.AddScoped<IReader>(provider => provider.GetRequiredService<DatabaseContext>());
        services.AddScoped<IWriter>(provider => provider.GetRequiredService<DatabaseContext>());

        services.AddSingleton<Profile, ApiProfile>();
    }
}