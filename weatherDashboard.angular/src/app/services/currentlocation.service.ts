import { Injectable } from '@angular/core';
import { LocationModel } from '../models/LocationModel';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class CurrentlocationService {
  constructor(private router: Router) {}

  private _CurrentLocation: LocationModel | null = null;
  public get CurrentLocation(): LocationModel | null {
    return this._CurrentLocation;
  }

  ChangeCurrentLocation(newLocation: LocationModel) {
    this._CurrentLocation = newLocation;
    this.router.navigate(['weather']);
  }
}
