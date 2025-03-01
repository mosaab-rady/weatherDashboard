import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { LocationModel } from '../models/LocationModel';

@Injectable({
  providedIn: 'root',
})
export class CurrentlocationService {
  constructor() {}
  private currentLocationSubject = new Subject<LocationModel>();
  currentLocationSubject$ = this.currentLocationSubject.asObservable();

  ChangeCurrentLocation(newLocation: LocationModel) {
    this.currentLocationSubject.next(newLocation);
  }
}
