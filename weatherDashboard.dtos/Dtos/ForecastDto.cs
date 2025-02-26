using System.Text.Json.Serialization;

namespace weatherDashboard.dtos;

public class ForecastDto{

    [JsonPropertyName("forecastday")]
    public List<ForecastDayDto> ForecastDay { get; set; }
}
