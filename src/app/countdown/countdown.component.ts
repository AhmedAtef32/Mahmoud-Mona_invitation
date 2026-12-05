import {
  Component,
  OnDestroy,
  OnInit,
  signal,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-countdown',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="text-center">
      <h3 class="font-serif text-2xl font-normal text-[#45392e] sm:text-3xl">
        Counting down to forever
      </h3>
      <p
        class="mt-2 font-sans text-[10px] uppercase tracking-[.2em] text-[#806843] sm:text-xs"
      >
        Our celebration begins in
      </p>
    </div>
    <div
      role="timer"
      aria-label="Time remaining until February 6, 2027 at 7 PM"
      class="mt-6 grid grid-cols-4 gap-2 text-center text-[#715735] sm:mt-8 sm:gap-4"
    >
      <div
        class="border border-[#cfb783]/50 bg-[#f7f4ee] px-1 py-3 sm:px-3 sm:py-4"
      >
        <span
          class="block font-serif text-3xl leading-none sm:text-4xl md:text-5xl"
          >{{ days() | number: '2.0' }}</span
        >
        <span
          class="mt-2 block font-sans text-[8px] uppercase tracking-[.16em] text-[#65594a] sm:text-[10px]"
          >Days</span
        >
      </div>
      <div
        class="border border-[#cfb783]/50 bg-[#f7f4ee] px-1 py-3 sm:px-3 sm:py-4"
      >
        <span
          class="block font-serif text-3xl leading-none sm:text-4xl md:text-5xl"
          >{{ hours() | number: '2.0' }}</span
        >
        <span
          class="mt-2 block font-sans text-[8px] uppercase tracking-[.16em] text-[#65594a] sm:text-[10px]"
          >Hours</span
        >
      </div>
      <div
        class="border border-[#cfb783]/50 bg-[#f7f4ee] px-1 py-3 sm:px-3 sm:py-4"
      >
        <span
          class="block font-serif text-3xl leading-none sm:text-4xl md:text-5xl"
          >{{ minutes() | number: '2.0' }}</span
        >
        <span
          class="mt-2 block font-sans text-[8px] uppercase tracking-[.16em] text-[#65594a] sm:text-[10px]"
          >Minutes</span
        >
      </div>
      <div
        class="border border-[#cfb783]/50 bg-[#f7f4ee] px-1 py-3 sm:px-3 sm:py-4"
      >
        <span
          class="block font-serif text-3xl leading-none sm:text-4xl md:text-5xl"
          >{{ seconds() | number: '2.0' }}</span
        >
        <span
          class="mt-2 block font-sans text-[8px] uppercase tracking-[.16em] text-[#65594a] sm:text-[10px]"
          >Seconds</span
        >
      </div>
    </div>
  `,
})
export class CountdownComponent implements OnInit, OnDestroy {
  readonly targetDate = new Date(2027, 1, 6, 19, 0, 0).getTime();
  days = signal(0);
  hours = signal(0);
  minutes = signal(0);
  seconds = signal(0);

  private intervalId?: ReturnType<typeof setInterval>;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    this.updateCountdown();
    if (isPlatformBrowser(this.platformId)) {
      this.intervalId = setInterval(() => {
        this.updateCountdown();
      }, 1000);
    }
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private updateCountdown(): void {
    const now = new Date().getTime();
    const distance = this.targetDate - now;

    if (distance < 0) {
      this.days.set(0);
      this.hours.set(0);
      this.minutes.set(0);
      this.seconds.set(0);
      if (this.intervalId) {
        clearInterval(this.intervalId);
      }
      return;
    }

    this.days.set(Math.floor(distance / (1000 * 60 * 60 * 24)));
    this.hours.set(
      Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    );
    this.minutes.set(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)));
    this.seconds.set(Math.floor((distance % (1000 * 60)) / 1000));
  }
}
