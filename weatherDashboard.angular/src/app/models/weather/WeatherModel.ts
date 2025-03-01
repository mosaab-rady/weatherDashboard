import { CurrentWeatherModel } from './CurrentWeatherModel';
import { ForecastModel } from './ForecastModel';
import { LocationModel } from '../LocationModel';

export interface WeatherModel {
  location: LocationModel;
  current: CurrentWeatherModel;
  forecast: ForecastModel;
}
