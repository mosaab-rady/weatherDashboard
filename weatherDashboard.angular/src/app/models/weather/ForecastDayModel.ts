import { AstroModel } from './AstroModel';
import { DayModel } from './DayModel';
import { HourModel } from './HourModel';

export interface ForecastDayModel {
  date: string;
  day: DayModel;
  astro: AstroModel;
  hour: HourModel[];
}
