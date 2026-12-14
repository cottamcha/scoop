import { serviceSummary } from './services';
import { features as f } from './features';
export const pages = {
  '/': [
    'Professional dog poo collection for gardens',
    'Get your garden back with residential dog poo collection. Check your postcode and ask for a personalised quote.',
  ],
  '/how-it-works': [
    'How it works',
    'From garden access to bagging the poo and using your own bin, see what happens on a visit.',
  ],
  '/services': [
    'Services',
    'Explore ' + serviceSummary + ' for your garden and see how we collect and bag the dog poo.',
  ],
  '/pricing': [
    'Pricing',
    'Choose a dog count, garden size and visit frequency for a personalised garden cleaning enquiry.',
  ],
  '/areas': [
    'Areas',
    'Check your postcode district for garden visits and find out how to request coverage.',
  ],
  '/about': [
    'About us',
    'Meet Biscuit, read our garden comic and find out why Scoop gives dog owners a hand with the daily poo patrol.',
  ],
  '/poo-calculator': [
    'Poo calculator',
    'Estimate your dog’s annual contributions, count the hours spent scooping and download a personalised award.',
  ],
  '/faqs': [
    'FAQs',
    'Search the Scoop FAQs for help with visits, garden access, pricing, bins and changes to a booking.',
  ],
  '/contact': [
    'Contact',
    'Ask about your garden, get help with a visit or start a personalised quote for a clean.',
  ],
  '/get-a-quote': [
    'Get a quote',
    'Tell us about your dogs, garden and preferred schedule to request a personal quote.',
  ],
  '/privacy': ['Privacy notice', 'About privacy, calculator data and enquiry details.'],
  '/terms': ['Terms of service', 'Information about our service terms and quote requests.'],
  '/404': ['Page missing', 'Someone’s buried this page. Find your way back home.'],
};
export type Route = keyof typeof pages;
export const enabled = (path: string) =>
  !((path === '/pricing' && !f.pricing) || (path === '/poo-calculator' && !f.calculator));
export const routes = (Object.keys(pages) as Route[]).filter(enabled);
export const mainNav = routes.filter((p) =>
  ['/how-it-works', '/services', '/pricing', '/areas'].includes(p),
);
export const moreNav = routes.filter((p) =>
  ['/about', '/poo-calculator', '/faqs', '/contact'].includes(p),
);
