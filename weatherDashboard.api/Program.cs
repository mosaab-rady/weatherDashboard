using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using weatherDashboard.api;
using weatherDashboard.database;
using weatherDashboard.entities;
using weatherDashboard.services;
using weatherDashboard.services.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddHttpClient<WeatherApiService>();
builder.Services.AddScoped<ILocationService, LocationService>();

builder.Services.AddControllers();

/// <summary>
/// Required NuGet packages:
/// 1) Microsoft.EntityFrameworkCore.Design
/// 2) Microsoft.AspNetCore.Diagnostics.EntityFrameworkCore
/// 3) Npgsql.EntityFrameworkCore.PostgreSQL
/// 4) EFCore.NamingConventions
/// 5) Microsoft.AspNetCore.Identity.EntityFrameworkCore
/// </summary>
builder.Services.AddDbContext<PostgresContext>(options =>
{
    options.UseNpgsql(builder.Configuration.GetSection("Database").Get<PostgresConnection>().ConnectionString)
    .UseSnakeCaseNamingConvention()
    .UseLoggerFactory(LoggerFactory.Create(builder => builder.AddConsole()))
    .EnableSensitiveDataLogging();
});

builder.Services.AddIdentity<AppUser, IdentityRole>(options =>
{
    options.Password.RequireUppercase = false;
    options.User.RequireUniqueEmail = true;
    // options.SignIn.RequireConfirmedEmail = true;
})
.AddEntityFrameworkStores<PostgresContext>()
.AddDefaultTokenProviders();

builder.Services.AddAutoMapper(typeof(MappingProfiles));

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.MapControllers();
app.Run();
