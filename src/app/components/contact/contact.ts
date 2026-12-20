import { Component, signal } from '@angular/core';

import { contactEmail, contactItems } from '../../models/site-content';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  protected readonly contactItems = contactItems;
  protected readonly contactEmail = contactEmail;
  protected readonly opened = signal(false);

  /** There is no back end: the form writes an email the visitor sends themselves. */
  protected compose(event: Event): void {
    event.preventDefault();
    const data = new FormData(event.target as HTMLFormElement);
    const name = String(data.get('name'));
    const body = [
      'The job we want help with:',
      String(data.get('job')),
      '',
      'Tools we use now:',
      String(data.get('tools') || 'Not sure'),
      '',
      name,
    ].join('\r\n');
    const subject = encodeURIComponent('Project enquiry from ' + name);
    window.location.href =
      'mailto:' + contactEmail + '?subject=' + subject + '&body=' + encodeURIComponent(body);
    this.opened.set(true);
  }
}
