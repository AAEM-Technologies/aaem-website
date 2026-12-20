export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceCard {
  title: string;
  description: string;
}

export interface ProjectCard {
  title: string;
  description: string;
  tags?: string[];
  url?: string;
  urlLabel?: string;
}

export interface ContactItem {
  label: string;
  value: string;
  href?: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const services: ServiceCard[] = [
  {
    title: 'Website Development',
    description: 'Professional business websites, landing pages, and responsive web experiences.',
  },
  {
    title: 'Mobile App Development',
    description: 'Android and cross-platform app development for real-world business problems.',
  },
  {
    title: 'Custom Software',
    description: 'Tailored systems to automate workflows, manage data, and improve operations.',
  },
  {
    title: 'Cloud & API Development',
    description: 'Secure backend APIs, cloud integrations, and scalable application architecture.',
  },
  {
    title: 'AI Automation',
    description: 'AI-powered tools, assistants, and workflow automation for small businesses.',
  },
  {
    title: 'Maintenance & Support',
    description: 'Ongoing improvements, bug fixes, hosting support, and technical guidance.',
  },
];

export const featuredProject: ProjectCard = {
  title: 'Finance Tracker App',
  description:
    'A personal finance tracking app designed to help users manage income, expenses, budgets, debts, and financial goals.',
  tags: ['Angular', 'Ionic', 'Firebase', 'Android', 'Finance'],
  url: 'https://play.google.com/store/apps/details?id=com.alirizi.financetracker&pcampaignid=web_share',
  urlLabel: 'View App',
};

export const portfolioPlaceholders: ProjectCard[] = [
  {
    title: 'Small Business Website',
    description: 'A clean website for service businesses with clear pages, contact actions, and mobile-first design.',
    tags: ['Angular', 'SEO', 'Responsive'],
  },
  {
    title: 'Booking & Enquiry System',
    description: 'A simple online system for capturing customer enquiries, appointments, and follow-ups.',
    tags: ['Forms', 'Email', 'Automation'],
  },
  {
    title: 'Business Dashboard',
    description: 'A secure dashboard for tracking jobs, customers, invoices, reports, and daily operations.',
    tags: ['Angular', '.NET API', 'Cloud'],
  },
  {
    title: 'Inventory Management Tool',
    description: 'Custom software to manage stock, suppliers, product data, and internal business workflows.',
    tags: ['Custom Software', 'Database', 'Reports'],
  },
  {
    title: 'Cloud API Integration',
    description: 'Backend APIs and integrations that connect websites, apps, payment tools, and third-party platforms.',
    tags: ['API', 'Azure', 'Integrations'],
  },
  {
    title: 'AI Admin Assistant',
    description: 'AI automation to help summarise enquiries, draft replies, organise data, and reduce repetitive admin.',
    tags: ['AI', 'Automation', 'Productivity'],
  },
];

export const skills = [
  'Angular',
  '.NET / APIs',
  'Azure',
  'Firebase',
  'Mobile apps',
  'Cloud systems',
  'AI automation',
  'Wordpress'
];

export const reasons = [
  'Business-focused solutions',
  'Clean and modern design',
  'Secure and scalable architecture',
  'Ongoing support after launch',
];

export const contactItems: ContactItem[] = [
  {
    label: 'Email',
    value: 'contact@aaemtechnologies.com',
    href: 'mailto:contact@aaemtechnologies.com',
  },
  {
    label: 'Phone',
    value: '+61 458 089 205',
    
    href: 'tel:+61458089205',
  },
  {
    label: 'Website',
    value: 'aaemtechnologies.com',
    href: 'https://aaemtechnologies.com',
  },
  {
    label: 'Location',
    value: 'Melbourne, Australia',
  },
];

export const quoteMailto =
  'mailto:hello@aaemtechnologies.com?subject=Project%20Enquiry%20-%20AAEM%20Technologies';
