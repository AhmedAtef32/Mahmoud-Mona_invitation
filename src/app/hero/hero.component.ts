import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section
      aria-labelledby="hero-title"
      class="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#332d27] px-5 py-20 sm:px-8"
    >
      <div class="absolute inset-0">
        <video
          autoplay
          loop
          muted
          playsinline
          preload="none"
          poster="images/video-poster.png"
          class="h-full w-full object-cover"
        >
          <source
            src="videos/wedding-background.mp4"
            type='video/mp4; codecs="avc1.42E01E, mp4a.40.2"'
          />
          <source
            src="videos/wedding-background.webm"
            type='video/webm; codecs="vp8, vorbis"'
          />
        </video>
        <div class="absolute inset-0 bg-[linear-gradient(180deg,rgba(24,21,18,.48),rgba(28,24,20,.32)_45%,rgba(24,21,18,.65))]"></div>
      </div>

      <div class="relative z-10 w-full max-w-5xl animate-fade-in   px-5 py-14 text-center text-[#fffdf8] sm:px-12 sm:py-16 md:px-20 md:py-20">
        <div class="absolute inset-[7px] " aria-hidden="true"></div>
        <p class="mb-8 font-sans text-[10px] uppercase tracking-[.36em] text-[#eadab5] sm:text-xs">
          With full hearts, we invite you
        </p>
        <h1 id="hero-title" class="flex flex-col items-center justify-center gap-1 font-serif font-normal leading-none sm:flex-row sm:gap-5 md:gap-8">
          <span class="font-script text-[clamp(3.5rem,12vw,8rem)] leading-[1.12]">Mahmoud</span>
          <span class="font-serif text-3xl italic text-[#eadab5] sm:text-5xl md:text-6xl" aria-label="and">&amp;</span>
          <span class="font-script text-[clamp(3.5rem,12vw,8rem)] leading-[1.12]">Mona</span>
        </h1>
        <div class="mx-auto my-9 flex max-w-sm items-center justify-center gap-4 sm:my-11" aria-hidden="true">
          <div class="h-px flex-1 bg-[#cfb783]/75"></div>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 fill-[#eadab5]" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <div class="h-px flex-1 bg-[#cfb783]/75"></div>
        </div>
        <p class="font-serif text-2xl tracking-[.16em] sm:text-3xl">February 6, 2027</p>
        <p class="mt-3 font-sans text-[10px] uppercase tracking-[.28em] text-white/75 sm:text-xs">
          KENZ Hall - Ramsis Complex <span class="px-2 text-[#eadab5]">·</span> Seven o’clock in the evening
        </p>
        <a
          href="#invitation"
          (click)="scrollToSection('invitation')"
          class="mt-10 inline-flex min-h-12 items-center justify-center ] px-7 py-3 font-sans text-[10px] uppercase tracking-[.24em] text-[#fffdf8] transition-colors hover:bg-[#eadab5] hover:text-[#332d27] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#eadab5] sm:mt-12 sm:text-xs"
        >
          Discover the invitation
        </a>
      </div>

      <div class="absolute bottom-5 left-1/2 z-10 -translate-x-1/2" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#eadab5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4v16m0 0 7-7m-7 7-7-7" />
        </svg>
      </div>
    </section>
  `,
  styleUrl: './hero.component.css',
})
export class HeroComponent implements OnInit {
  constructor(private activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.fragment.subscribe((fragment: string | null) => {
      if (fragment) this.jumpToSection(fragment);
    });
  }

  scrollToSection(section: string): void {
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  }

  jumpToSection(section: string | null): void {
    if (section) {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
