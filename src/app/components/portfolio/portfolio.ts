import { Component } from '@angular/core';

import { featuredProject, portfolioPlaceholders } from '../../models/site-content';

@Component({
  selector: 'app-portfolio',
  imports: [],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
})
export class PortfolioComponent {
  protected readonly featuredProject = featuredProject;
  protected readonly portfolioPlaceholders = portfolioPlaceholders;
}
