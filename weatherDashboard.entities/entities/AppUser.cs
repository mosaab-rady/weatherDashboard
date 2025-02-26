using Microsoft.AspNetCore.Identity;

namespace weatherDashboard.entities;

public class AppUser : IdentityUser
{
    public string FirstName { get; set; }
    public string LastName { get; set; }

    public List<Location> Locations { get; set; }
}