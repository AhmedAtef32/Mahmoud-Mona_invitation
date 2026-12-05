import { Component } from '@angular/core';

@Component({
  selector: 'app-ending-letter',
  standalone: true,
  template: `
    <section aria-labelledby="closing-title" class="relative overflow-hidden bg-[#f7f4ee] px-5 py-20 text-center sm:px-8 sm:py-28 md:py-36">
      <div class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#b3945c]/60 to-transparent" aria-hidden="true"></div>
      <div class="mx-auto max-w-3xl">
        <p class="font-sans text-[10px] uppercase tracking-[.3em] text-[#806843] sm:text-xs">Until we meet</p>
        <h2 id="closing-title" class="mt-4 font-serif text-4xl font-normal text-[#45392e] sm:text-5xl">A day to remember</h2>
        <p class="mx-auto mt-6 max-w-xl font-serif text-lg leading-8 text-[#51483d] sm:text-xl sm:leading-9">
          We look forward to celebrating this new beginning with the people who make our lives brighter.
        </p>
        <p class="mt-10 font-script text-6xl text-[#715735] sm:text-7xl">Mahmoud &amp; Mona</p>
        <time datetime="2027-02-06" class="mt-4 block font-sans text-[10px] uppercase tracking-[.24em] text-[#806843] sm:text-xs">
          February 6, 2027 <span class="px-2 text-[#b3945c]">·</span> KENZ Hall - Ramsis Complex
        </time>
      </div>
    </section>
  `,
  styleUrl: './ending-letter.component.css',
})
export class EndingLetterComponent {}
