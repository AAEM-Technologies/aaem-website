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
};

export const portfolioPlaceholders: ProjectCard[] = [
  {
    title: 'Business Website Projects',
    description: 'Responsive websites built for clear messaging, trust, and conversion.',
  },
  {
    title: 'Custom App Projects',
    description: 'Business tools and mobile applications shaped around practical workflows.',
  },
  {
    title: 'Cloud/API Projects',
    description: 'Cloud integrations and backend services designed for dependable operations.',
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
    value: 'aaentechnologies@gmail.com',
    href: 'mailto:aaentechnologies@gmail.com',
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
  'mailto:aaemtechnologies@gmail.com?subject=Project%20Enquiry%20-%20AAEM%20Technologies';
