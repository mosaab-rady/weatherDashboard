import { Component, Input } from '@angular/core';
import { LocationModel } from '../../models/LocationModel';
import { CurrentWeatherModel } from '../../models/weather/CurrentWeatherModel';

@Component({
  selector: 'app-temp',
  imports: [],
  templateUrl: './temp.component.html',
  styleUrl: './temp.component.css',
})
export class TempComponent {
  @Input() location!: LocationModel;
  @Input() currentWeather!: CurrentWeatherModel;
}
