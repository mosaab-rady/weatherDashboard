using Microsoft.AspNetCore.Mvc;
using weatherDashboard.services.Services;

namespace weatherDashboard.api.Controllers;

[ApiController]
[Route("api/[controller]")]

public class WeatherApiController(WeatherApiService weatherApiService) : ControllerBase
{

    [HttpGet("{location}")]
    public async Task<IActionResult> GetWeather(string location, [FromQuery] int days = 1)
    {
        var weatherData = await weatherApiService.GetWeatherAsync(location, days);
        if (weatherData == null)
        {
            return NotFound();
        }
        return Ok(weatherData);
    }
}
