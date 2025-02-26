using System.Text.Json.Serialization;

namespace weatherDashboard.dtos;

public class AstroDto{

    [JsonPropertyName("sunrise")]
    public string Sunrise { get; set; }  


    [JsonPropertyName("sunset")]
    public string Sunset { get; set; }
}
