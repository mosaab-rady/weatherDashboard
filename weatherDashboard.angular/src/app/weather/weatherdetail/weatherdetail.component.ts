import { Component, Input } from '@angular/core';
import { CurrentWeatherModel } from '../../models/weather/CurrentWeatherModel';
import { AstroModel } from '../../models/weather/AstroModel';

@Component({
  selector: 'app-weatherdetail',
  imports: [],
  templateUrl: './weatherdetail.component.html',
  styleUrl: './weatherdetail.component.css',
})
export class WeatherdetailComponent {
  @Input() currentWeather!: CurrentWeatherModel;
  @Input() astro!: AstroModel;
}
