import { Component } from '@angular/core';

import { agentJobs, buildServices } from '../../models/site-content';

@Component({
  selector: 'app-services',
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class ServicesComponent {
  protected readonly agentJobs = agentJobs;
  protected readonly buildServices = buildServices;
}
