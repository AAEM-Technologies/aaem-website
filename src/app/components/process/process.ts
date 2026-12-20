import { Component } from '@angular/core';

import { processSteps, safeguards } from '../../models/site-content';

@Component({
  selector: 'app-process',
  templateUrl: './process.html',
  styleUrl: './process.scss',
})
export class ProcessComponent {
  protected readonly processSteps = processSteps;
  protected readonly safeguards = safeguards;
}
