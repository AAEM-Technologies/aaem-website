import { Component } from '@angular/core';

import { navItems } from '../../models/site-content';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {
  protected readonly navItems = navItems;
}
