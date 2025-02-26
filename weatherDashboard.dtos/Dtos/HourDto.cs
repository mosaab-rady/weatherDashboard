using System.Text.Json.Serialization;

namespace weatherDashboard.dtos;

public class HourDto{

    [JsonPropertyName("time")]
    public string Time { get; set; }


    [JsonPropertyName("temp_c")]
    public double Temp_c { get; set; }


    [JsonPropertyName("condition")]
    public CurrentConditionDto Condition { get; set; }

    [JsonPropertyName("wind_kph")]
    public double Wind_kph { get; set; }

    [JsonPropertyName("humidity")]
    public double Humidity { get; set; }

    [JsonPropertyName("feelslike_c")]
    public double Feelslike_c { get; set; } 

    [JsonPropertyName("will_it_rain")]
    public int Will_it_rain { get; set; }

    [JsonPropertyName("chance_of_rain")]
    public int Chance_of_rain { get; set; }

    [JsonPropertyName("will_it_snow")]
    public int Will_it_snow { get; set; }

    [JsonPropertyName("chance_of_snow")]
    public int Chance_of_snow { get; set; }

    [JsonPropertyName("uv")]
    public double Uv { get; set; }
}