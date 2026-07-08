import { Component } from '@angular/core';

import { contactItems, quoteMailto } from '../../models/site-content';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  protected readonly contactItems = contactItems;
  protected readonly quoteMailto = quoteMailto;
}
