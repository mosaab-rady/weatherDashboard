using weatherDashboard.entities;

namespace weatherDashboard.services;

public interface ILocationService
{
    Task<IEnumerable<Location>> GetLocationsAsync();

    Task<IEnumerable<Location>> GetUserLocationsAsync(string userId);

    Task<Location> GetLocationByIdAsync(Guid id);

    Task DeleteLocation(Guid id);

    Task CreateLocationAsync(Location location);

    Task EditLocationAsync(Guid id, Location location);

    Task<Location> GetUserDefaultLocation(string userId);

    Task MakeUserLocationsIsDefaultFalse(string userId);

    Task<bool> CheckIfUserHasLocationWithThatName(string userId, string name);
}