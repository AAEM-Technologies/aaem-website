import { Component } from '@angular/core';

import { services } from '../../models/site-content';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class ServicesComponent {
  protected readonly services = services;
}
