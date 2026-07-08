import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent {
  protected readonly capabilities = [
    'Business websites',
    'Mobile apps',
    'Custom software',
    'Cloud APIs',
    'AI automation',
  ];
}
