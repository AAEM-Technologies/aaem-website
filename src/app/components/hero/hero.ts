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

  protected readonly stats = [
    { value: '100%', label: 'Australian-based' },
    { value: '6', label: 'Core services' },
    { value: '24h', label: 'Response time' },
    { value: '1:1', label: 'Direct with your builder' },
  ];
}
