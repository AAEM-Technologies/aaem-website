import { Component } from '@angular/core';

import { navItems } from '../../models/site-content';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  protected readonly navItems = navItems.filter((item) => item.label !== 'Home');
  protected readonly year = new Date().getFullYear();
}
