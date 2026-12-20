import { Component } from '@angular/core';

import { AgentBoardComponent } from '../agent-board/agent-board';

@Component({
  selector: 'app-hero',
  imports: [AgentBoardComponent],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent {}
