using System.Runtime.CompilerServices;
using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using weatherDashboard.dtos;
using weatherDashboard.entities;

namespace weatherDashboard.api;

[ApiController]
[Route("api/[controller]")]
public class AccountController(UserManager<AppUser> userManager, SignInManager<AppUser> signInManager, IMapper mapper) : ControllerBase
{

    // 1) login
    [HttpPost("login")]
    public async Task<ActionResult<UserDto>> Login(LoginDto loginDto)
    {
        // 1) get user
        var user = await userManager.FindByNameAsync(loginDto.Email);
        // 2) check if user exist
        if (user is null)
        {
            return Problem(
             detail: "Invalid Email or Password",
             statusCode: StatusCodes.Status400BadRequest);
        }
        // 3) check for password and sign in
        var result = await signInManager.PasswordSignInAsync(user, loginDto.Password, false, false);
        if (!result.Succeeded)
        {
            return Problem(
                detail: "Invalid Email or Password",
                statusCode: StatusCodes.Status400BadRequest);
        }
        // 4) return user
        return mapper.Map<UserDto>(user);
    }


    // 2) sign up
    [HttpPost("signup")]
    public async Task<ActionResult<UserDto>> Signup(SignupDto signupDto)
    {
        // 1) create user
        var user = new AppUser
        {
            Email = signupDto.Email,
            FirstName = signupDto.FirstName,
            LastName = signupDto.LastName,
            UserName = signupDto.Email
        };

        var result = await userManager.CreateAsync(user, signupDto.Password);

        // 2) if there is an error
        if (!result.Succeeded)
        {
            return BadRequest(result.Errors);
        }

        // sign user in
        await signInManager.SignInAsync(user, false);

        // 3) return ok
        return mapper.Map<UserDto>(user);
    }

    // 3) log out
    [Authorize]
    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        await signInManager.SignOutAsync();
        return NoContent();
    }


    [AcceptVerbs("GET", "POST")]
    [Route("notloggedin")]
    public IActionResult NotLoggedIn()
    {
        return Problem(
            detail: "You are not logged in please log in first to get access.",
            statusCode: StatusCodes.Status401Unauthorized);
    }


    [HttpGet("isEmailUsed")]
    public async Task<bool> IsEmailUsed(string email)
    {
        var user = await userManager.FindByEmailAsync(email);

        if (user is null)
        {
            return false;
        }
        else
        {
            return true;
        }
    }



    [HttpGet("isAuthenticted")]
    public async Task<ActionResult<UserDto>> IsAuthenticated()
    {
        if (User.Identity.IsAuthenticated)
        {
            AppUser user = await userManager.FindByEmailAsync(User.Identity.Name);
            UserDto userDto = mapper.Map<UserDto>(user);
            return userDto;
        }
        return Unauthorized();
    }
}