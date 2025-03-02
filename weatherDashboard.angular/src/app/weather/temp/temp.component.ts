import { Component, Input } from '@angular/core';
import { LocationModel } from '../../models/LocationModel';
import { CurrentWeatherModel } from '../../models/weather/CurrentWeatherModel';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-temp',
  imports: [RouterModule],
  templateUrl: './temp.component.html',
  styleUrl: './temp.component.css',
})
export class TempComponent {
  @Input() location!: LocationModel;
  @Input() currentWeather!: CurrentWeatherModel;
}
