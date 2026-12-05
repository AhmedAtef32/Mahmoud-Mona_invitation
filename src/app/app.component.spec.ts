import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { CountdownComponent } from './countdown/countdown.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have a personalized invitation title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Mahmoud & Mona Wedding Invitation');
  });

  it('should show the couple names in the hero', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const heroTitle = compiled.querySelector('app-hero h1')?.textContent ?? '';
    expect(heroTitle).toContain('Mahmoud');
    expect(heroTitle).toContain('Mona');
  });
});

describe('CountdownComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CountdownComponent],
    }).compileComponents();
  });

  it('should target February 6, 2027 at 7 PM', () => {
    const fixture = TestBed.createComponent(CountdownComponent);
    expect(fixture.componentInstance.targetDate).toBe(
      new Date(2027, 1, 6, 19, 0, 0).getTime(),
    );
  });
});
