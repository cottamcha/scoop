import type { Route } from '../config/pages';
import { home } from './home';
export interface Closing {
  title: string;
  art: string;
  body?: string;
  href?: string;
  action?: string;
  carry?: boolean;
}
export const closings: Partial<Record<Route, Closing>> = {
  '/': { title: home.final, art: 'satisfied' },
  '/faqs': {
    title: 'Still scratching your head?',
    body: 'Ask us about your garden or an existing visit.',
    action: 'Get in touch',
    href: '/contact',
    art: 'listening',
  },
  '/contact': {
    title: 'Less talking. More scooping.',
    body: 'Ready for a price? Tell us about your dogs and garden.',
    action: 'Get my quote',
    art: 'patrol',
  },
  '/pricing': {
    title: 'One less chore starts here.',
    action: 'Check my visit',
    href: '#price',
    art: 'calendar',
  },
  '/poo-calculator': {
    title: 'Fancy retiring from poo patrol?',
    action: 'Get my quote',
    href: '/get-a-quote?dogs=1',
    art: 'poo',
    carry: true,
  },
  '/areas': { title: 'Tell us about your patch.', art: 'gate' },
  '/about': { title: 'More time for fetch.', art: 'ball' },
  '/services': {
    title: 'Need a hand choosing?',
    art: 'puzzled',
    href: '/faqs',
    action: 'Explore FAQs',
  },
  '/how-it-works': { title: 'Your garden. Our dirty work.', art: 'run' },
};
