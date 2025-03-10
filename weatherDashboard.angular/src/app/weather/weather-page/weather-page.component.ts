import { Component, OnInit } from '@angular/core';
import { CurrentlocationService } from '../../services/currentlocation.service';
import { WeatherService } from '../../services/weather.service';
import { WeatherModel } from '../../models/weather/WeatherModel';
import { TempComponent } from '../temp/temp.component';
import { WeatherdetailComponent } from '../weatherdetail/weatherdetail.component';
import { DaysComponent } from '../days/days.component';
import { HoursComponent } from '../hours/hours.component';
import { RouterModule } from '@angular/router';
import { LocationService } from '../../services/location.service';
import { AccountService } from '../../services/account.service';

@Component({
  selector: 'app-weather-page',
  imports: [
    TempComponent,
    WeatherdetailComponent,
    DaysComponent,
    HoursComponent,
    RouterModule,
  ],
  templateUrl: './weather-page.component.html',
  styleUrl: './weather-page.component.css',
})
export class WeatherPageComponent implements OnInit {
  weather!: WeatherModel;
  /**
   *
   */
  constructor(
    private currentLocationService: CurrentlocationService,
    private weatherService: WeatherService,
    private locationService: LocationService,
    private accountService: AccountService
  ) {}

  ngOnInit(): void {
    this.GetWeatherDataForCurrentLocation();
  }

  private GetWeatherDataForCurrentLocation(): void {
    const location = this.currentLocationService.CurrentLocation;
    if (location) {
      this.weatherService
        .GetWeather(`${location!.lat},${location!.lon}`, 3)
        .subscribe({
          next: (w) => (this.weather = w),
          error: () => {},
          complete: () => {
            this.CreateNewLocation();
          },
        });
    }
  }

  // create new location
  private CreateNewLocation() {
    this.accountService.User.subscribe((u) => {
      if (u !== null) {
        let existing = this.locationService.UserLocations.find(
          (l) => l.name === this.weather.location.name
        );
        if (!existing) {
          this.locationService
            .CreateLocation({
              isDefault: false,
              userId: u.id,
              city: this.weather.location.name,
              region: this.weather.location.region,
              country: this.weather.location.country,
              lat: this.weather.location.lat,
              lon: this.weather.location.lon,
              tz_id: this.weather.location.tz_id,
            })
            .subscribe();
        }
      }
    });
  }
}
