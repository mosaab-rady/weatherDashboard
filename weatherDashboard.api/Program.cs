using Microsoft.AspNetCore.Authentication.Cookies;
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

builder.Services.AddControllers();


// add cors 
builder.Services.AddCors(options =>
{
    options.AddPolicy("Allow", poloicy =>
    {
        poloicy
        .WithOrigins(builder.Configuration["Frontend:url"])
        .AllowAnyMethod()
        .AllowAnyHeader()
        .AllowCredentials();
    });
});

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


builder.Services.AddHttpClient<WeatherApiService>();
builder.Services.AddScoped<ILocationService, LocationService>();
builder.Services.AddAutoMapper(typeof(MappingProfiles));


builder.Services.ConfigureApplicationCookie(options =>
{
    options.Cookie.HttpOnly = false;
    options.Cookie.SecurePolicy = CookieSecurePolicy.Always;
    options.Cookie.SameSite = SameSiteMode.None;

    options.Events.OnRedirectToLogin = context =>
    {
        context.Response.Redirect("/api/account/notloggedin");
        return Task.CompletedTask;
    };
});


var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

// enable cors
app.UseCors("Allow");

app.MapControllers();
app.Run();
