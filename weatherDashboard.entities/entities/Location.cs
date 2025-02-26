using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace weatherDashboard.entities;

public class Location
{
    public Guid Id { get; set; }

    [MaxLength(50)]
    public string Name { get; set; }

    [MaxLength(50)]
    public string Region { get; set; }

    [MaxLength(50)]
    public string Country { get; set; }
    public double Lat { get; set; }
    public double Lon { get; set; }
    public string TimeZone { get; set; }
    public string LocalTime { get; set; }
    public bool IsDefault { get; set; }

    [ForeignKey("User")]
    public string UserId { get; set; }
    public AppUser User { get; set; }
}