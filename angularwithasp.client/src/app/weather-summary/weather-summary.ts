import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-weather-summary',
  standalone: false,
  templateUrl: './weather-summary.html',
  styleUrl: './weather-summary.css'
})
export class WeatherSummary {

  @Input() forecasts: { temperatureC: number }[] = [];

  get highest() {
    return Math.max(...this.forecasts.map(f => f.temperatureC));
  }

  get lowest() {
    return Math.min(...this.forecasts.map(f => f.temperatureC));
  }

  get average() {
    const total = this.forecasts.reduce(
      (sum, f) => sum + f.temperatureC, 0
    );

    return (total / this.forecasts.length).toFixed(1);
  }
}
