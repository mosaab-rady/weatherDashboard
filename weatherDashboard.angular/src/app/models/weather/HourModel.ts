import { CurrentConditionModel } from './CurrentConditionModel';

export interface HourModel {
  time: string;
  temp_c: number;
  condition: CurrentConditionModel;
  wind_kph: number;
  humidity: number;
  feelslike_c: number;
  will_it_rain: number;
  chance_of_rain: number;
  will_it_snow: number;
  chance_of_snow: number;
  uv: number;
}
