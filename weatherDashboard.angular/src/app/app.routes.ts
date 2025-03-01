import { Routes } from '@angular/router';
import { LocationPageComponent } from './location/location-page/location-page.component';
import { WeatherPageComponent } from './weather/weather-page/weather-page.component';

export const routes: Routes = [
  { path: '', component: LocationPageComponent },
  { path: 'weather', component: WeatherPageComponent },
];
