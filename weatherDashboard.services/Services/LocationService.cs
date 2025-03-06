using Microsoft.EntityFrameworkCore;
using weatherDashboard.database;
using weatherDashboard.entities;

namespace weatherDashboard.services;

/// <summary>
/// Service for managing locations.
/// </summary>
public class LocationService(PostgresContext context) : ILocationService
{


    public async Task<bool> CheckIfUserHasLocationWithThatName(string userId, string name)
    {
        bool existing = await context.Locations.AnyAsync(l => l.UserId == userId && l.Name == name);

        return existing;
    }

    /// <summary>
    /// Creates a new location.
    /// </summary>
    /// <param name="location">The location to create.</param>
    public async Task CreateLocationAsync(Location location)
    {
        await context.Locations.AddAsync(location);
        await context.SaveChangesAsync();
    }

    /// <summary>
    /// Deletes a location by its ID.
    /// </summary>
    /// <param name="id">The ID of the location to delete.</param>
    public async Task DeleteLocation(Guid id)
    {
        var location = await context.Locations.FindAsync(id);
        if (location != null)
        {
            context.Locations.Remove(location);
            await context.SaveChangesAsync();
        }
    }

    /// <summary>
    /// Edits an existing location.
    /// </summary>
    /// <param name="id">The ID of the location to edit.</param>
    /// <param name="location">The updated location data.</param>
    public async Task EditLocationAsync(Guid id, Location location)
    {
        var existingLocation = await context.Locations.FindAsync(id);
        if (existingLocation != null)
        {
            existingLocation = location;
            context.Locations.Update(existingLocation);
            await context.SaveChangesAsync();
        }
    }

    /// <summary>
    /// Gets a location by its ID.
    /// </summary>
    /// <param name="id">The ID of the location to retrieve.</param>
    /// <returns>The location with the specified ID.</returns>
    public async Task<Location> GetLocationByIdAsync(Guid id)
    {
        var location = await context.Locations.FindAsync(id);
        return location;
    }

    /// <summary>
    /// Gets all locations.
    /// </summary>
    /// <returns>A list of all locations.</returns>
    public async Task<IEnumerable<Location>> GetLocationsAsync()
    {
        var locations = await context.Locations.ToListAsync();
        return locations;
    }



    /// <summary>
    /// Gets the defaultlocation for a specific user.
    /// </summary>
    /// <param name="userId">The ID of the user.</param>
    /// <returns>A default location for the specified user.</returns>
    public async Task<Location> GetUserDefaultLocation(string userId)
    {
        var location = await context.Locations.FirstOrDefaultAsync(l => l.UserId == userId && l.IsDefault);
        return location;
    }

    /// <summary>
    /// Gets locations for a specific user.
    /// </summary>
    /// <param name="userId">The ID of the user.</param>
    /// <returns>A list of locations for the specified user.</returns>
    public async Task<IEnumerable<Location>> GetUserLocationsAsync(string userId)
    {
        var locations = await context.Locations.Where(l => l.UserId == userId).ToListAsync();
        return locations;
    }

    public async Task MakeUserLocationsIsDefaultFalse(string userId)
    {
        await context.Locations.Where(l => l.UserId == userId).ExecuteUpdateAsync(set => set.SetProperty(l => l.IsDefault, false));
    }
}