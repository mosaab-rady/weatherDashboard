using System.Text.Json.Serialization;

namespace weatherDashboard.dtos;

public class DayDto
{

    [JsonPropertyName("maxtemp_c")]
    public double Maxtemp_c { get; set; }

    [JsonPropertyName("mintemp_c")]
    public double Mintemp_c { get; set; }



    [JsonPropertyName("avgtemp_c")]
    public double Avgtemp_c { get; set; }



    [JsonPropertyName("maxwind_kph")]
    public double Maxwind_kph { get; set; }



    [JsonPropertyName("avgvis_km")]
    public double Avgvis_km { get; set; }



    [JsonPropertyName("avghumidity")]
    public double Avghumidity { get; set; }



    [JsonPropertyName("daily_will_it_rain")]
    public int Daily_will_it_rain { get; set; }



    [JsonPropertyName("daily_chance_of_rain")]
    public int Daily_chance_of_rain { get; set; }


    [JsonPropertyName("daily_will_it_snow")]
    public int Daily_will_it_snow { get; set; }



    [JsonPropertyName("daily_chance_of_snow")]
    public int Daily_chance_of_snow { get; set; }


    [JsonPropertyName("condition")]
    public CurrentConditionDto Condition { get; set; }


    [JsonPropertyName("uv")]
    public double Uv { get; set; }
}
