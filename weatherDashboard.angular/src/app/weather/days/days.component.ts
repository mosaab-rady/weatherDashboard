import { Component, Input } from '@angular/core';
import { ForecastDayModel } from '../../models/weather/ForecastDayModel';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-days',
  imports: [CommonModule],
  templateUrl: './days.component.html',
  styleUrl: './days.component.css',
})
export class DaysComponent {
  @Input() forcast!: ForecastDayModel[];
}
