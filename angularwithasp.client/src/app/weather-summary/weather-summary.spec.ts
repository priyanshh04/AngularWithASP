import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeatherSummary } from './weather-summary';

describe('WeatherSummary', () => {
  let component: WeatherSummary;
  let fixture: ComponentFixture<WeatherSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WeatherSummary],
    }).compileComponents();

    fixture = TestBed.createComponent(WeatherSummary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
