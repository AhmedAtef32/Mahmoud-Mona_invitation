import { Component } from '@angular/core';

@Component({
  selector: 'app-map',
  standalone: true,
  template: `
    <section
      aria-labelledby="location-title"
      class="bg-[#fbf9f4] px-5 py-20 sm:px-8 sm:py-28 md:py-32"
    >
      <div class="mx-auto max-w-6xl">
        <div class="mb-10 text-center sm:mb-14">
          <p
            class="font-sans text-[10px] uppercase tracking-[.3em] text-[#806843] sm:text-xs"
          >
            We’ll be waiting for you
          </p>
          <h2
            id="location-title"
            class="mt-3 font-serif text-4xl font-normal text-[#45392e] sm:text-5xl"
          >
            Find your way to us
          </h2>
          <p class="mt-3 font-serif text-lg text-[#65594a] sm:text-xl">
            KENZ Hall - Ramsis Complex
          </p>
        </div>
        <div
          class="grid overflow-hidden border border-[#cfb783]/60 bg-[#f7f4ee] shadow-[0_20px_60px_rgba(75,59,40,.08)] md:grid-cols-[1.45fr_.8fr]"
        >
          <iframe
            src="https://maps.google.com/maps?q=KENZ%20Hall%20Ramsis%20Complex&output=embed"
            title="Map to KENZ Hall - Ramsis Complex"
            class="h-72 w-full border-0 sm:h-96 md:h-full md:min-h-[28rem]"
            allowfullscreen
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>

          <div
            class="flex flex-col justify-center px-7 py-9 sm:px-10 sm:py-12 md:px-10 lg:px-14"
          >
            <div class="mb-6 h-px w-12 bg-[#b3945c]"></div>
            <p
              class="font-sans text-[10px] uppercase tracking-[.25em] text-[#806843]"
            >
              The celebration
            </p>
            <h3
              class="mt-3 font-serif text-3xl font-normal text-[#45392e] sm:text-4xl"
            >
              KENZ Hall
            </h3>
            <p class="mt-2 font-serif text-lg text-[#65594a]">
              Ramsis Complex
            </p>
            <p class="mt-6 font-sans text-sm leading-6 text-[#51483d]">
              We can’t wait to welcome you. Tap below for directions and venue
              details.
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&amp;query=KENZ%20Hall%20Ramsis%20Complex"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-7 inline-flex min-h-12 w-fit items-center justify-center bg-[#715735] px-6 py-3 font-sans text-[10px] uppercase tracking-[.2em] text-[#fffdf8] transition-colors hover:bg-[#56432b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#715735] sm:text-xs"
            >
              Get directions
              <span class="ml-3" aria-hidden="true">↗</span>
            </a>
            <p class="mt-4 font-sans text-xs text-[#65594a]">
              February 6, 2027 <span class="px-1 text-[#b3945c]">·</span> 7:00
              PM
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './map.component.css',
})
export class MapComponent {}
