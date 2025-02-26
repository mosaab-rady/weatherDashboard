using System.Text.Json.Serialization;

namespace weatherDashboard.dtos;

public class CurrnetWeatherDto
{

    [JsonPropertyName("last_updated")]
    public string Last_updated { get; set; }

    [JsonPropertyName("temp_c")]
    public double Temp { get; set; }

    [JsonPropertyName("condition")]
    public CurrentConditionDto Condition { get; set; }

    [JsonPropertyName("wind_kph")]
    public double Wind_kph { get; set; }

    [JsonPropertyName("humidity")]
    public double Humidity { get; set; }

    [JsonPropertyName("feelslike_c")]
    public double Feelslike_c { get; set; }

    [JsonPropertyName("vis_km")]
    public double Vis_km { get; set; }

    [JsonPropertyName("uv")]
    public double Uv { get; set; }
}