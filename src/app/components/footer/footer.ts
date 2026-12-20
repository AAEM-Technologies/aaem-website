import { Component } from '@angular/core';

import { navItems } from '../../models/site-content';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  protected readonly navItems = navItems;
  protected readonly year = new Date().getFullYear();
}
