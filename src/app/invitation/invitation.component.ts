import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CountdownComponent } from '../countdown/countdown.component';
import { AppStateService } from '../state/app.state';

@Component({
  selector: 'app-invitation',
  standalone: true,
  imports: [CommonModule, CountdownComponent],
  templateUrl: './invitation.component.html',
})
export class InvitationComponent {
  constructor(public state: AppStateService) {}

  saveToCalendar() {
    const eventTitle = 'Mahmoud Mekawy & Mona Zaki Wedding Celebration';
    const eventDate = '20270206';
    const eventTime = '190000';
    const eventEndTime = '220000';
    const eventLocation = 'KENZ Hall - Ramsis Complex';
    const eventDescription =
      'Join us to celebrate the wedding of Mahmoud Mekawy and Mona Zaki.';

    const calendarUrl = new URL('https://calendar.google.com/calendar/render');
    calendarUrl.search = new URLSearchParams({
      action: 'TEMPLATE',
      text: eventTitle,
      dates: `${eventDate}T${eventTime}/${eventDate}T${eventEndTime}`,
      location: eventLocation,
      details: eventDescription,
    }).toString();

    window.open(calendarUrl.toString(), '_blank', 'noopener,noreferrer');
  }
}
