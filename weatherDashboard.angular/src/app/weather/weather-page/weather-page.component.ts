import { Component, OnInit } from '@angular/core';
import { CurrentlocationService } from '../../services/currentlocation.service';
import { WeatherService } from '../../services/weather.service';
import { WeatherModel } from '../../models/weather/WeatherModel';
import { TempComponent } from '../temp/temp.component';
import { WeatherdetailComponent } from '../weatherdetail/weatherdetail.component';
import { DaysComponent } from '../days/days.component';
import { HoursComponent } from '../hours/hours.component';
import { RouterModule } from '@angular/router';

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
    private weatherService: WeatherService
  ) {}

  ngOnInit(): void {
    this.GetWeatherDataForCurrentLocation();
  }

  private GetWeatherDataForCurrentLocation(): void {
    const location = this.currentLocationService.CurrentLocation;
    if (location) {
      this.weatherService
        .GetWeather(`${location!.lat},${location!.lon}`, 7)
        .subscribe({
          next: (w) => (this.weather = w),
          complete: () => {
            // console.log(this.weather);
          },
        });
    }
  }
}
