import { Component } from '@angular/core';

import { reasons, skills } from '../../models/site-content';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutComponent {
  protected readonly skills = skills;
  protected readonly reasons = reasons;
}
