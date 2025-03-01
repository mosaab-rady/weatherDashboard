import { Component, OnInit } from '@angular/core';
import { LocationService } from '../../services/location.service';
import { CurrentlocationService } from '../../services/currentlocation.service';

@Component({
  selector: 'app-current-location',
  imports: [],
  templateUrl: './current-location.component.html',
  styleUrl: './current-location.component.css',
})
export class CurrentLocationComponent implements OnInit {
  /**
   *
   */
  constructor(
    private locationService: LocationService,
    private currentLocationService: CurrentlocationService
  ) {}
  ngOnInit(): void {
    this.GetCurrentLocation();
  }

  private async GetCurrentLocation() {
    const currentLocation = await this.locationService.GetCurrentLocation();
    this.currentLocationService.ChangeCurrentLocation(currentLocation);
  }
}
