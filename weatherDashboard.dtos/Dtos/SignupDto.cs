using System.ComponentModel.DataAnnotations;

namespace weatherDashboard.dtos;

public class SignupDto
{

    [Required]
    public string FirstName { get; set; }
    [Required]
    public string LastName { get; set; }
    [Required]
    public string Email { get; set; }
    [Required]
    public string Password { get; set; }
    [Required]
    [Compare("Password", ErrorMessage = "Password and confirm password must be the same.")]
    public string ConfirmPassword { get; set; }
}