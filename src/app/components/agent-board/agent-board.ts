import { Component, ElementRef, OnDestroy, computed, signal, viewChild } from '@angular/core';

import { APPROVAL_SLOT, LAST_SLOT, agentRuns } from '../../models/agent-runs';

@Component({
  selector: 'app-agent-board',
  templateUrl: './agent-board.html',
  styleUrl: './agent-board.scss',
})
export class AgentBoardComponent implements OnDestroy {
  protected readonly runs = agentRuns;
  protected readonly selected = signal(0);
  protected readonly slot = signal(APPROVAL_SLOT);
  protected readonly run = computed(() => this.runs[this.selected()]);
  protected readonly waiting = computed(() => this.slot() === APPROVAL_SLOT);
  protected readonly finished = computed(() => this.slot() === LAST_SLOT);

  protected readonly steps = computed(() =>
    this.run().steps.map((step) => ({
      ...step,
      who: this.run().lanes[step.lane],
      gate: step.at === APPROVAL_SLOT,
      later: step.at > this.slot(),
    })),
  );

  protected readonly status = computed(() => {
    if (this.waiting()) return 'Paused. Nothing goes out until you approve.';
    if (this.finished()) return 'Finished. You made one decision and the agents did the rest.';
    return this.slot() < APPROVAL_SLOT
      ? 'The agents are working.'
      : 'Approved. The agents carry on.';
  });

  private readonly statusLine = viewChild.required<ElementRef<HTMLElement>>('statusLine');
  private timer?: ReturnType<typeof setTimeout>;

  protected start(index: number): void {
    this.selected.set(index);
    this.slot.set(1);
    this.advanceTo(APPROVAL_SLOT);
  }

  protected approve(): void {
    // The button is about to disappear, so keep keyboard focus on the board.
    this.statusLine().nativeElement.focus({ preventScroll: true });
    this.slot.set(APPROVAL_SLOT + 1);
    this.advanceTo(LAST_SLOT);
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }

  private advanceTo(target: number): void {
    clearTimeout(this.timer);
    if (this.slot() >= target) return;
    this.timer = setTimeout(() => {
      this.slot.update((slot) => slot + 1);
      this.advanceTo(target);
    }, 900);
  }
}
