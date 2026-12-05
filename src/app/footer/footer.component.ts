import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="border-t border-[#cfb783]/50 bg-[#ede8de] px-5 py-10 text-center sm:py-12">
      <div class="mx-auto max-w-4xl">
        <p class="font-script text-5xl text-[#715735] sm:text-6xl">M <span class="font-serif text-2xl italic text-[#b3945c]">&amp;</span> M</p>
        <p class="mt-3 font-sans text-[10px] uppercase tracking-[.2em] text-[#65594a] sm:text-xs">
          Mahmoud Mekawy &amp; Mona Zaki
        </p>
        <p class="mt-2 font-sans text-[10px] uppercase tracking-[.18em] text-[#806843]">February 6, 2027 · 7:00 PM</p>
        <p class="mt-5 font-serif text-base italic text-[#65594a]">Thank you for being part of our story</p>
      </div>
    </footer>
  `,
})
export class FooterComponent {}
