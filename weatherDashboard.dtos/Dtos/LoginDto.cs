using System.ComponentModel.DataAnnotations;

namespace weatherDashboard.dtos;

public class LoginDto
{
    [Required]
    public string Email { get; set; }

    [Required]
    public string Password { get; set; }
}