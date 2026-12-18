import { HttpClient } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';

interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {

  forecasts = signal<WeatherForecast[]>([]);
  loading = signal(true);
  error = signal('');

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getForecasts();
  }

  getForecasts() {
    this.loading.set(true);
    this.error.set('');

    this.http.get<WeatherForecast[]>('/weatherforecast')
      .subscribe({
        next: (data) => {
          this.forecasts.set(data);
          this.loading.set(false);
        },
        error: (err) => {
          console.error(err);
          this.error.set('Failed to load weather data');
          this.loading.set(false);
        }
      });
  }
}
