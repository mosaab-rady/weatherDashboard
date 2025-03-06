using System.ComponentModel.DataAnnotations;

namespace weatherDashboard.dtos;

public class CreateLocationDto
{
    public bool IsDefault { get; set; }

    [Required]
    public string UserId { get; set; }
    [Required]
    public string City { get; set; }
    [Required]
    public string Region { get; set; }
    [Required]
    public string Country { get; set; }
    [Required]
    public double Lat { get; set; }
    [Required]
    public double Lon { get; set; }

    [Required]
    public string Tz_id { get; set; }

}