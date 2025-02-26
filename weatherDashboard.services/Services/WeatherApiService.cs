using System.Text.Json;
using Microsoft.Extensions.Configuration;
using weatherDashboard.dtos;

namespace weatherDashboard.services.Services;

public class WeatherApiService(HttpClient httpClient, IConfiguration configuration)
{
    private readonly string apiKey = configuration["WeatherApi:ApiKey"];


    public async Task<WeatherApiDto> GetWeatherAsync(string location, int days)
    {
        string url = $"http://api.weatherapi.com/v1/forecast.json?key={apiKey}&q={location}&days={days}";

        var response = await httpClient.GetAsync(url);
        if (response.IsSuccessStatusCode)
        {
            var content = await response.Content.ReadAsStringAsync();
            var weather = JsonSerializer.Deserialize<WeatherApiDto>(content);

            return weather;
        }
        else
        {
            throw new HttpRequestException($"Request to weather API failed with status code {response.StatusCode}");
        }

    }
}