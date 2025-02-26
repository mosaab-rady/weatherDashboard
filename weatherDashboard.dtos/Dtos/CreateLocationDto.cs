namespace weatherDashboard.dtos;

public class CreateLocationDto
{
    public bool IsDefault { get; set; }
    public string UserId { get; set; }
    public string City { get; set; }
    public string Region { get; set; }
    public string Country { get; set; }
    public double Lat { get; set; }
    public double Lon { get; set; }

}