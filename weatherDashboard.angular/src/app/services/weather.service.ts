import { Injectable } from '@angular/core';
import { WeatherModel } from '../models/weather/WeatherModel';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  constructor(private http: HttpClient) {}

  GetWeather(
    coordinatesLatLonOrName: string,
    days: number
  ): Observable<WeatherModel> {
    const url = `http://api.weatherapi.com/v1/forecast.json?key=${environment.weatherApiKey}&q=${coordinatesLatLonOrName}&days=${days}`;

    return this.http.get<WeatherModel>(url);
  }
}
