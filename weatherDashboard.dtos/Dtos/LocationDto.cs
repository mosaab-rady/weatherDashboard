using System.Text.Json.Serialization;


namespace weatherDashboard.dtos;
public class LocationDto
{
    public Guid Id { get; set; }
    public bool IsDefault { get; set; }
    public string UserId { get; set; }

    [JsonPropertyName("name")]
    public string City { get; set; }


    [JsonPropertyName("region")]
    public string Region { get; set; }

    [JsonPropertyName("country")]
    public string Country { get; set; }


    [JsonPropertyName("lat")]
    public double Lat { get; set; }



    [JsonPropertyName("lon")]
    public double Lon { get; set; }


    [JsonPropertyName("tz_id")]
    public string Tz_id { get; set; }


    [JsonPropertyName("localtime")]
    public string LocalTime { get; set; }
}