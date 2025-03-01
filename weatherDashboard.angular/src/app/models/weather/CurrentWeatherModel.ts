import { CurrentConditionModel } from './CurrentConditionModel';

export interface CurrentWeatherModel {
  last_updated: string;
  temp_c: number;
  condition: CurrentConditionModel;
  wind_kph: number;
  humidity: number;
  feelslike_c: number;
  vis_km: number;
  uv: number;
}
