using AutoMapper;

using weatherDashboard.dtos;
using weatherDashboard.entities;

namespace weatherDashboard.api;

public class MappingProfiles : Profile
{
    public MappingProfiles()
    {
        CreateMap<Location, LocationDto>()
               .ForMember(dest => dest.City, opt => opt.MapFrom(src => src.Name))
               .ForMember(dest => dest.Tz_id, opt => opt.MapFrom(src => src.TimeZone))
               .ForMember(dest => dest.LocalTime, opt => opt.MapFrom(src => src.LocalTime));
        CreateMap<AppUser, UserDto>();
    }
}