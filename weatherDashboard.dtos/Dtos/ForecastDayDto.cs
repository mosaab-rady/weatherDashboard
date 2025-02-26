using System.Text.Json.Serialization;

namespace weatherDashboard.dtos;
public class ForecastDayDto
{
    [JsonPropertyName("date")]
    public string Date { get; set; }

    [JsonPropertyName("day")]
    public DayDto Day { get; set; }

    [JsonPropertyName("astro")]
    public AstroDto Astro { get; set; }

    [JsonPropertyName("hour")]
    public List<HourDto> Hour { get; set; }
}
