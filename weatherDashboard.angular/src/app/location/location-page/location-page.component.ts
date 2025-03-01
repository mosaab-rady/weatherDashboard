import { Component } from '@angular/core';
import { CurrentLocationComponent } from '../current-location/current-location.component';
import { MapComponent } from '../map/map.component';

@Component({
  selector: 'app-location-page',
  imports: [CurrentLocationComponent, MapComponent],
  templateUrl: './location-page.component.html',
  styleUrl: './location-page.component.css',
})
export class LocationPageComponent {}
