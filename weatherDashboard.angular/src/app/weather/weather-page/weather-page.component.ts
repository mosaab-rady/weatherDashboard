import { Component, OnInit } from '@angular/core';
import { CurrentlocationService } from '../../services/currentlocation.service';

@Component({
  selector: 'app-weather-page',
  imports: [],
  templateUrl: './weather-page.component.html',
  styleUrl: './weather-page.component.css',
})
export class WeatherPageComponent implements OnInit {
  /**
   *
   */
  constructor(private currentLocationService: CurrentlocationService) {}
  ngOnInit(): void {
    console.log(this.currentLocationService.CurrentLocation);
  }
}
