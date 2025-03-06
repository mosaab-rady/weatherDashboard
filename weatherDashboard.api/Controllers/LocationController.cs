using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using weatherDashboard.dtos;
using weatherDashboard.entities;
using weatherDashboard.services;

namespace weatherDashboard.api;

[Authorize]
[ApiController]
[Route("api/[controller]")]

public class LocationController(ILocationService locationService, IMapper mapper) : ControllerBase
{
    // 1) get all locations
    [HttpGet]
    public async Task<IEnumerable<LocationDto>> GetAllLocations()
    {
        var locations = await locationService.GetLocationsAsync();
        return mapper.Map<IEnumerable<LocationDto>>(locations);
    }

    // 2) get user locations
    [HttpGet("{userId}/locations")]
    public async Task<IEnumerable<LocationDto>> GetUserLocations(string userId)
    {
        var locations = await locationService.GetUserLocationsAsync(userId);
        return mapper.Map<IEnumerable<LocationDto>>(locations);
    }


    // 3) create location
    [HttpPost]
    public async Task<IActionResult> CreateLocation(CreateLocationDto createLocation)
    {
        // 1) create location
        var location = new Location
        {
            IsDefault = createLocation.IsDefault,
            Name = createLocation.City,
            Region = createLocation.Region,
            Country = createLocation.Country,
            Lon = createLocation.Lon,
            Lat = createLocation.Lat,
            UserId = createLocation.UserId,
            TimeZone = createLocation.Tz_id
        };

        // handle the unique constraint of city name and userId
        bool existing = await locationService.CheckIfUserHasLocationWithThatName(location.UserId, location.Name);
        if (existing)
        {
            return BadRequest(new { detail = "Location with that name already exists" });
        }


        // make user location isDefault property false
        if (location.IsDefault)
        {
            await locationService.MakeUserLocationsIsDefaultFalse(location.UserId);
        }

        await locationService.CreateLocationAsync(location);
        // 2) return ok
        return Ok(new { detail = "Created Location successfully" });
    }


    // 4) delete location
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteLocation(Guid id)
    {
        var location = await locationService.GetLocationByIdAsync(id);
        if (location == null)
        {
            return NotFound(new { detail = "Location not found" });
        }

        await locationService.DeleteLocation(id);
        return Ok(new { detail = "Deleted Location successfully" });
    }


    // 5) edit location
    [HttpPut("{id}")]
    public async Task<IActionResult> EditLocationIsDefault(Guid id, EditLocationDto editLocationDto)
    {
        // 1) get location
        var location = await locationService.GetLocationByIdAsync(id);
        if (location == null)
        {
            return NotFound(new { detail = "Location not found" });
        }

        // 2) edit user locations
        if (editLocationDto.IsDefault)
        {
            await locationService.MakeUserLocationsIsDefaultFalse(location.UserId);
        }

        location.IsDefault = editLocationDto.IsDefault;
        await locationService.EditLocationAsync(id, location);

        return Ok(new { detail = "Updated Location successfully" });
    }

    // 6) get user default location
    [HttpGet("{userId}/defaultlocation")]
    public async Task<ActionResult<LocationDto>> GetUserDefaultLocation(string userId)
    {
        var location = await locationService.GetUserDefaultLocation(userId);
        if (location == null)
        {
            return NotFound(new { detail = "Default location not found" });
        }

        return mapper.Map<LocationDto>(location);
    }
}