import { Component } from '@angular/core';

@Component({
  selector: 'app-wedding-letter',
  standalone: true,
  template: `
    <section aria-labelledby="letter-title" class="relative overflow-hidden bg-[#ede8de] px-5 py-20 sm:px-8 sm:py-28 md:py-36">
      <div class="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full border border-[#b3945c]/25 sm:h-[26rem] sm:w-[26rem]" aria-hidden="true"></div>
      <div class="relative mx-auto max-w-5xl">
        <div class="mb-10 text-center sm:mb-14">
          <p class="font-sans text-[10px] uppercase tracking-[.3em] text-[#806843] sm:text-xs">A note from us</p>
          <h2 id="letter-title" class="mt-3 font-serif text-4xl font-normal text-[#45392e] sm:text-5xl">To our favorite people</h2>
        </div>
        <div class="grid overflow-hidden border border-[#cfb783]/55 bg-[#f9f7f1] shadow-[0_24px_70px_rgba(75,59,40,.08)] md:grid-cols-[.8fr_1.2fr]">
          <div class="relative flex min-h-64 flex-col items-center justify-center overflow-hidden bg-[#715735] px-8 py-12 text-center text-[#fffdf8] sm:min-h-80 md:min-h-full">
            <div class="absolute inset-3 border border-[#eadab5]/35" aria-hidden="true"></div>
            <p class="font-sans text-[10px] uppercase tracking-[.26em] text-[#eadab5]">The beginning of</p>
            <p class="mt-5 font-script text-6xl leading-[1.15] sm:text-7xl">our forever</p>
            <div class="mt-7 h-px w-12 bg-[#cfb783]"></div>
            <p class="mt-5 font-serif text-lg italic text-white/85">February 6, 2027</p>
          </div>
          <div class="px-7 py-9 sm:px-12 sm:py-12 md:px-14 md:py-16">
            <p class="font-serif text-xl italic text-[#715735] sm:text-2xl">Dear family and friends,</p>
            <div class="mt-5 space-y-4 font-serif text-base leading-8 text-[#51483d] sm:text-lg sm:leading-9">
              <p>Some days become precious because of the people who share them with us. As we begin this next chapter together, having you by our side would mean the world.</p>
              <p>We cannot wait to gather, make memories, and celebrate the love and kindness that have brought us here. Thank you for being such a special part of our story.</p>
            </div>
            <div class="mt-8 border-t border-[#cfb783]/55 pt-6">
              <p class="font-sans text-[10px] uppercase tracking-[.22em] text-[#806843]">With all our love</p>
              <p class="mt-2 font-script text-5xl text-[#715735] sm:text-6xl">Mahmoud &amp; Mona</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './wedding-letter.component.css',
})
export class WeddingLetterComponent {}
