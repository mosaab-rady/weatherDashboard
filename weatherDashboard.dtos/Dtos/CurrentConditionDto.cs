using System.Text.Json.Serialization;

namespace weatherDashboard.dtos;

public class CurrentConditionDto
{
    [JsonPropertyName("text")]
    public string Text { get; set; }

    [JsonPropertyName("icon")]
    public string Icon { get; set; }
    
}