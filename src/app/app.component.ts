import { Component, computed, Signal, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IntroVideoComponent } from './intro-video/intro-video.component';
import { InvitationComponent } from './invitation/invitation.component';
import { MusicControlComponent } from './music-control/music-control.component';
import { HeroComponent } from './hero/hero.component';
import { MapComponent } from './map/map.component';
import { WeddingLetterComponent } from './wedding-letter/wedding-letter.component';
import { EndingLetterComponent } from './ending-letter/ending-letter.component';
import { FooterComponent } from './footer/footer.component';
import { AppStateService } from './state/app.state';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    HeroComponent,
    MapComponent,
    WeddingLetterComponent,
    EndingLetterComponent,
    FooterComponent,
    IntroVideoComponent,
    InvitationComponent,
    MusicControlComponent
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'Mahmoud & Mona Wedding Invitation';
  constructor(public state: AppStateService) {}
  videoLoaded: Signal<boolean> = computed(() => this.state.videoLoaded());
}
