export interface LinkItem {
  label: string;
  href: string;
}

export const navItems: LinkItem[] = [
  { label: 'What agents do', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Our work', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

/** Jobs an agent team can take on, and the point where the owner decides. */
export const agentJobs = [
  {
    title: 'Calls and enquiries',
    agents:
      'Reply to missed calls, web forms and emails, ask the right questions and pass on the details.',
    you: 'Take over any conversation',
  },
  {
    title: 'Quotes and proposals',
    agents: 'Turn an enquiry into a draft quote using your price list and past jobs.',
    you: 'Approve the price before it goes out',
  },
  {
    title: 'Bookings and reminders',
    agents: 'Offer open times, update the calendar and remind customers before the visit.',
    you: 'Set the hours and the rules',
  },
  {
    title: 'Invoices and follow-up',
    agents: 'Prepare invoices, match payments and write polite reminders for late ones.',
    you: 'Approve reminders and write-offs',
  },
  {
    title: 'Leads and tenders',
    agents: 'Watch for work that suits you, pull out the requirements and draft a response.',
    you: 'Decide what to bid on',
  },
  {
    title: 'Reports and data entry',
    agents: 'Move data between your systems and send a short summary of what changed.',
    you: 'Choose what you want to see',
  },
];

export const processSteps = [
  {
    title: 'Map the job',
    text: 'We walk through one time-consuming task with you: who does it, which tools it touches, where it goes wrong.',
  },
  {
    title: 'Build the team',
    text: 'We build the agents for that task, connect them to your tools and set what each one may do.',
  },
  {
    title: 'Run it beside you',
    text: 'The agents draft and you check every result. We fix what they get wrong before anything goes live.',
  },
  {
    title: 'Hand over the routine',
    text: 'Routine steps run on their own. Important ones still wait for you, and we keep supporting it.',
  },
];

export const safeguards = [
  {
    title: 'Approval before action',
    text: 'You pick the steps that need your yes, such as sending a price or moving money.',
  },
  {
    title: 'Only the access it needs',
    text: 'Each agent gets the tools for its own task and nothing else.',
  },
  {
    title: 'A record of every step',
    text: 'You can look back at what each agent did, when, and what it was working from.',
  },
  {
    title: 'A person when it is unsure',
    text: 'When something does not fit the rules, the job stops and comes to you.',
  },
];

export const buildServices = [
  { title: 'Websites', text: 'Business sites and landing pages that work on every screen.' },
  { title: 'Mobile apps', text: 'Android and cross-platform apps for customers or staff.' },
  {
    title: 'Custom software',
    text: 'Dashboards, booking systems and inventory tools built around how you work.',
  },
  {
    title: 'Cloud and APIs',
    text: 'Secure back ends, and connections between the tools you already use.',
  },
  { title: 'Support', text: 'Hosting, fixes and improvements after launch.' },
];

export const contactEmail = 'contact@aaemtechnologies.com';

export const contactItems: { label: string; value: string; href: string }[] = [
  { label: 'Email', value: contactEmail, href: 'mailto:' + contactEmail },
  { label: 'Phone', value: '+61 458 089 205', href: 'tel:+61458089205' },
];
