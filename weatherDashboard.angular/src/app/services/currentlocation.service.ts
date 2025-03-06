import { Injectable } from '@angular/core';
import { LocationModel } from '../models/LocationModel';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class CurrentlocationService {
  constructor(private router: Router) {}

  private _CurrentLocation!: LocationModel;
  public get CurrentLocation(): LocationModel {
    return this._CurrentLocation;
  }

  private set CurrentLocation(location: LocationModel) {
    this._CurrentLocation = location;
  }

  ChangeCurrentLocation(newLocation: LocationModel) {
    this.CurrentLocation = newLocation;
    this.router.navigate(['/weather']);
  }
}
