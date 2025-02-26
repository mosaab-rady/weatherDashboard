using System.Text.Json.Serialization;

namespace weatherDashboard.dtos;

    
public class WeatherApiDto
{
    [JsonPropertyName("location")]
    public LocationDto Location { get; set; }

    [JsonPropertyName("current")]
    public CurrnetWeatherDto Currnet { get; set; }

    [JsonPropertyName("forecast")]
    public ForecastDto Forecast { get; set; }
}