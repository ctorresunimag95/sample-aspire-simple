import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { App } from './app';
import { WeatherService } from './services/weather.service';

describe('App', () => {
  let weatherServiceMock: jasmine.SpyObj<WeatherService>;

  beforeEach(async () => {
    weatherServiceMock = jasmine.createSpyObj('WeatherService', ['getWeatherForecast']);

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: WeatherService, useValue: weatherServiceMock }],
    }).compileComponents();
  });

  it('should create the app', () => {
    weatherServiceMock.getWeatherForecast.and.returnValue(of([]));
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render weather table rows', async () => {
    const mockForecasts = [
      {
        date: '2026-06-08',
        temperatureC: 21,
        summary: 'Hot',
        temperatureF: 69,
      },
    ];
    weatherServiceMock.getWeatherForecast.and.returnValue(of(mockForecasts));

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Weather forecast');
    expect(compiled.querySelector('tbody tr td')?.textContent).toContain('2026-06-08');
  });
});
