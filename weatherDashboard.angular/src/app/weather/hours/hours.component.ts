import { Component, Input } from '@angular/core';
import { HourModel } from '../../models/weather/HourModel';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hours',
  imports: [CommonModule],
  templateUrl: './hours.component.html',
  styleUrl: './hours.component.css',
})
export class HoursComponent {
  @Input() hourData!: HourModel[];
}
