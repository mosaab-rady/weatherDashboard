import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LocationModel } from '../models/LocationModel';
import { environment } from '../../environments/environment.development';
import { CreateLocationModel } from '../models/CreateLocation';
import { EditLocationModel } from '../models/EditLocation';

@Injectable({
  providedIn: 'root',
})
export class LocationService {
  private api = environment.apiUrl + '/api/location';

  private _UserLocations: LocationModel[] = [];
  public get UserLocations(): LocationModel[] {
    return this._UserLocations;
  }
  public set UserLocations(v: LocationModel[]) {
    this._UserLocations = v;
  }

  constructor(private http: HttpClient) {}

  // 1) get user locations
  GetUserLocations(userId: string): Observable<LocationModel[]> {
    return this.http.get<LocationModel[]>(`${this.api}/${userId}/locations`, {
      withCredentials: true,
    });
  }

  // 2) create location
  CreateLocation(model: CreateLocationModel): Observable<object> {
    return this.http.post<object>(`${this.api}`, model, {
      withCredentials: true,
    });
  }

  // 3) edit location
  EditLocation(id: string, model: EditLocationModel): Observable<object> {
    return this.http.put<object>(`${this.api}/${id}`, model, {
      withCredentials: true,
    });
  }

  // 4) delete location
  DeleteLocation(locationId: string): Observable<object> {
    return this.http.delete<object>(`${this.api}/${locationId}`, {
      withCredentials: true,
    });
  }

  // 5) get user`s default location
  DefaultLocation(userId: string): Observable<LocationModel> {
    return this.http.get<LocationModel>(
      `${this.api}/${userId}/defaultlocation`,
      { withCredentials: true }
    );
  }

  // 6) get user current location
  GetCurrentLocation(): Promise<LocationModel> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by this browser.'));
      } else {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            resolve({
              country: '',
              id: '',
              isDefault: false,
              localtime: '',
              name: '',
              region: '',
              tz_id: '',
              userId: '',
              lat: position.coords.latitude,
              lon: position.coords.longitude,
            });
          },
          (error) => reject(error)
        );
      }
    });
  }
}
