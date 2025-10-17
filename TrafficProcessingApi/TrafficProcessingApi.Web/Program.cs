using System.Xml.Linq;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;
using TrafficProcessingApi.Common.Mvc;
using TrafficProcessingApi.Context;
using TrafficProcessingApi.Web.Extensions;
using TrafficProcessingApi.Web.Middleware;

#pragma warning disable CS1591 // Missing XML comment for publicly visible type or member

namespace TrafficProcessingApi.Web;

public class Program
{
    public static async Task Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);
        var connectionString = builder.Configuration.GetConnectionString("DbConnection");
        
        AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);
        AppContext.SetSwitch("Npgsql.DisableDateTimeInfinityConversions", true);
        var dbContextOpts = new DbContextOptionsBuilder<DatabaseContext>().UseNpgsql(connectionString).Options;
        builder.Services.AddSingleton(dbContextOpts);
        
        if (args.Contains("--migrate"))
        {
            Console.WriteLine("Выполнение миграций");
            
            var context = new DatabaseContext(dbContextOpts);
            await context.Database.MigrateAsync();
            
            Console.WriteLine("Выполнено!");
            return;
        }
        
        builder.Services.ConfigureAuth(builder.Configuration);
        builder.Services.ConfigureLayers();
        builder.Services.AddCommon();
        builder.Services.RegisterAutoMapper();
        builder.Services.AddSwaggerGen(options =>
        {
            options.AddSecurityDefinition(JwtBearerDefaults.AuthenticationScheme,
                new()
                {
                    Name = "Authorization",
                    Type = SecuritySchemeType.Http,
                    Scheme = JwtBearerDefaults.AuthenticationScheme,
                    BearerFormat = "JWT",
                    In = ParameterLocation.Header,
                    Description =
                        "Заголовок авторизации JWT с использованием схемы Bearer. \r\n\r\n Введите ваш токен в текстовое поле ниже.\r\n\r\nПример: \"eyJhbGciOiJI**********Eomy5nEqws\"",
                });

            options.AddSecurityRequirement(new()
            {
                {
                    new()
                    {
                        Reference = new()
                            { Type = ReferenceType.SecurityScheme, Id = JwtBearerDefaults.AuthenticationScheme, },
                        Scheme = "oauth2",
                        Name = JwtBearerDefaults.AuthenticationScheme,
                        In = ParameterLocation.Header,
                    },
                    Array.Empty<string>()
                }
            });

            var dir = new DirectoryInfo(AppContext.BaseDirectory);
            foreach (var fi in dir.EnumerateFiles("*.xml"))
            {
                var doc = XDocument.Load(fi.FullName);
                options.IncludeXmlComments(() => new(doc.CreateReader()), true);
            }
        });
        
        builder.Services.AddCors(options =>
        {
            var section = builder.Configuration.GetSection("CorsPolicyOrigins");
            var origins = section.Get<string[]>() ?? [];
            options.AddPolicy("debugPolicy", config =>
            {
                config.WithOrigins(origins)
                    .SetIsOriginAllowed(_ => true)
                    .AllowAnyMethod()
                    .AllowAnyHeader()
                    .AllowCredentials();
            });
        });

        builder.Services.AddControllers(opts =>
        {
        });
        builder.Services.AddEndpointsApiExplorer();
        builder.Services.AddSwaggerGen();

        var app = builder.Build();

        app.Use(async (context, next) =>
        {
            Console.WriteLine($"Request from {context.Request.Host}");
            await next();
        });

        app.UseMiddleware<ExceptionMiddleware>();
        // Configure the HTTP request pipeline.
        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI();
            app.UseCors("debugPolicy");
        }

        app.UseHttpsRedirection();
        app.MapControllers();

        await app.RunAsync();
    }
}