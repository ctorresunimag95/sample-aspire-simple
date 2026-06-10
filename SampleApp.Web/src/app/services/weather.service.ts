import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export type WeatherForecast = {
  date: string;
  temperatureC: number;
  summary: string;
  temperatureF: number;
};

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private readonly httpClient = inject(HttpClient);

  getWeatherForecast(): Observable<WeatherForecast[]> {
    return this.httpClient.get<WeatherForecast[]>('/api/weatherforecast');
  }
}
