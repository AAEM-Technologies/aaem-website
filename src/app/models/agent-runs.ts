/** "lane" is an index into "lanes"; "at" is the time slot, 1 to 6. */
export interface RunStep {
  lane: number;
  at: number;
  text: string;
}

export interface AgentRun {
  tab: string;
  lanes: string[];
  steps: RunStep[];
  approve: string;
}

/** Every run pauses at this slot until the owner approves. */
export const APPROVAL_SLOT = 4;
export const LAST_SLOT = 6;

export const agentRuns: AgentRun[] = [
  {
    tab: 'Missed call',
    lanes: ['Front desk agent', 'Quote agent', 'Calendar agent', 'Accounts agent', 'You'],
    approve: 'Approve quote',
    steps: [
      { lane: 0, at: 1, text: 'Texts the caller back' },
      { lane: 0, at: 2, text: 'Asks for the address, photos and problem' },
      { lane: 1, at: 3, text: 'Drafts a quote from your price list' },
      { lane: 2, at: 3, text: 'Finds two open times' },
      { lane: 4, at: 4, text: 'Check the price' },
      { lane: 1, at: 5, text: 'Sends the quote' },
      { lane: 2, at: 6, text: 'Books the time they choose' },
      { lane: 3, at: 6, text: 'Gets the invoice ready' },
    ],
  },
  {
    tab: 'Late invoice',
    lanes: ['Accounts agent', 'Inbox agent', 'Writing agent', 'Calendar agent', 'You'],
    approve: 'Approve reminder',
    steps: [
      { lane: 0, at: 1, text: 'Finds an invoice past its due date' },
      { lane: 0, at: 2, text: 'Checks no payment has arrived' },
      { lane: 1, at: 2, text: 'Looks for a recent reply or dispute' },
      { lane: 2, at: 3, text: 'Drafts a polite reminder' },
      { lane: 4, at: 4, text: 'Check the wording' },
      { lane: 1, at: 5, text: 'Sends the reminder' },
      { lane: 0, at: 6, text: 'Watches for the payment' },
      { lane: 3, at: 6, text: 'Sets a follow-up call' },
    ],
  },
  {
    tab: 'New tender',
    lanes: ['Scout agent', 'Reading agent', 'Writing agent', 'Checking agent', 'You'],
    approve: 'Approve bid',
    steps: [
      { lane: 0, at: 1, text: 'Spots a tender that suits you' },
      { lane: 1, at: 2, text: 'Lists the requirements and dates' },
      { lane: 2, at: 3, text: 'Drafts a short summary' },
      { lane: 3, at: 3, text: 'Flags anything you may not meet' },
      { lane: 4, at: 4, text: 'Decide if it is worth it' },
      { lane: 2, at: 5, text: 'Writes the full response' },
      { lane: 3, at: 6, text: 'Checks every question is answered' },
    ],
  },
];
