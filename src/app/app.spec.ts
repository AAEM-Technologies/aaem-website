import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('renders the headline', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h1')?.textContent).toContain('AI agents');
  });

  it('holds the run until the owner approves it', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const board = fixture.nativeElement.querySelector('app-agent-board') as HTMLElement;
    expect(board.querySelectorAll('.step.later').length).toBe(3);

    board.querySelector<HTMLButtonElement>('.approve')!.click();
    await new Promise((done) => setTimeout(done, 2200));
    await fixture.whenStable();
    expect(board.querySelector('.approve')).toBeNull();
    expect(board.querySelectorAll('.step.later').length).toBe(0);
  });
});
