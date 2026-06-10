import { Component, inject, signal } from '@angular/core';
import { WeatherService, type WeatherForecast } from './services/weather.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly weatherService = inject(WeatherService);

  protected readonly forecasts = signal<WeatherForecast[]>([]);
  protected readonly isLoading = signal(true);
  protected readonly errorMessage = signal('');

  constructor() {
    this.loadForecasts();
  }

  loadForecasts(): void {
    this.weatherService.getWeatherForecast().subscribe({
      next: (forecasts) => {
        this.forecasts.set(forecasts);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Unable to load weather data right now.');
        this.isLoading.set(false);
      },
    });
  }
}
