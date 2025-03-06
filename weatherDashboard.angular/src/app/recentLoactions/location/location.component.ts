import { Component, EventEmitter, Input, Output } from '@angular/core';
import { LocationModel } from '../../models/LocationModel';
import { LocationService } from '../../services/location.service';
import { CurrentlocationService } from '../../services/currentlocation.service';

@Component({
  selector: 'app-location',
  imports: [],
  templateUrl: './location.component.html',
  styleUrl: './location.component.css',
})
export class LocationComponent {
  @Input() location!: LocationModel;
  @Output() locationDeleted = new EventEmitter<string>();

  /**
   *
   */
  constructor(
    private locationService: LocationService,
    private currentLocationService: CurrentlocationService
  ) {}

  // 1) delete location
  DeleteLocation() {
    this.locationService.DeleteLocation(this.location.id).subscribe({
      complete: () => {
        this.locationDeleted.emit(this.location.id);
      },
    });
  }

  // 2) make location as default
  MakeDefault() {
    this.locationService
      .EditLocation(this.location.id, {
        id: this.location.id,
        isDefault: true,
      })
      .subscribe();
  }

  // 3) get weather for location
  GetWeatherForLocation() {
    this.currentLocationService.ChangeCurrentLocation(this.location);
  }
}
