import { features as f } from './features';
export const pages = {
  '/': [
    'Dog waste removal for UK gardens',
    'Get your garden back with residential dog poo collection. Check your postcode and ask for a personalised quote.',
  ],
  '/how-it-works': [
    'How it works',
    'From garden access to bagging the poo and using your own bin, see what happens on a visit.',
  ],
  '/services': [
    'Services',
    'Explore weekly, fortnightly and one-off dog waste collection for gardens with one dog or a whole pack.',
  ],
  '/pricing': [
    'Pricing',
    'Choose a dog count, garden size and visit frequency for a personalised garden cleaning enquiry.',
  ],
  '/areas': [
    'Areas',
    'Check your postcode district for local dog waste removal and find out how to request coverage.',
  ],
  '/about': [
    'About us',
    'Get to know the idea behind our garden service, what matters to us and our mascot Biscuit.',
  ],
  '/poo-calculator': [
    'Poo calculator',
    'Estimate your dog’s annual contributions, count the hours spent scooping and download a personalised award.',
  ],
  '/faqs': [
    'FAQs',
    'Find answers about garden access, dog poo collection, your bin, booking and prices.',
  ],
  '/contact': ['Contact', 'Find ways to get in touch with our team about your dog and garden.'],
  '/get-a-quote': [
    'Get a quote',
    'Tell us about your dogs, garden and preferred schedule to request a personal quote.',
  ],
  '/privacy': ['Privacy notice', 'About privacy, calculator data and enquiry details.'],
  '/terms': ['Terms of service', 'Information about our service terms and quote requests.'],
  '/404': ['Page missing', 'This page has gone walkies. Find your way back home.'],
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
