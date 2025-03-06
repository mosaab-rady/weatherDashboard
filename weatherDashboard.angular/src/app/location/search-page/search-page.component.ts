import { Component } from '@angular/core';
import { MapComponent } from '../map/map.component';
import { CommonModule } from '@angular/common';
import { CurrentLocationComponent } from '../current-location/current-location.component';

@Component({
  selector: 'app-search-page',
  imports: [MapComponent, CommonModule, CurrentLocationComponent],
  templateUrl: './search-page.component.html',
  styleUrl: './search-page.component.css',
})
export class SearchPageComponent {
  chooseCurrentLocationBtn: boolean = false;
  chooseCurrentLocation() {
    this.chooseCurrentLocationBtn = true;
  }
}
