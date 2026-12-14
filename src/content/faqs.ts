import { binCopy, policy, serviceSummary, regular, once, cadence } from '../config/services';
import { features } from '../config/features';

export const topics = {
  start: 'Getting started',
  visits: 'Our visits',
  prices: 'Pricing',
  regular: 'Regular cleans',
  access: 'Dogs & access',
  waste: 'Waste & bins',
  changes: 'Changes & cancellations',
};
export type Topic = keyof typeof topics;
export type Question = {
  id: string;
  topic: Topic;
  q: string;
  a: string;
  keywords?: string;
  link?: [string, string];
  show?: boolean;
};
const quote: [string, string] = ['Start a quote', '/get-a-quote'];
const contact: [string, string] = ['Get in touch', '/contact'];
const booking: [string, string] = ['Ask about a booking', '/contact#booking'];
const change: [string, string] = ['Discuss a change', '/contact#change'];
const visits: [string, string] = ['See how a visit works', '/how-it-works'];
const services: [string, string] = ['Explore our services', '/services'];
const recurring = regular.length > 0;
const answers: Question[] = [
  {
    id: 'what-we-do',
    topic: 'start',
    q: 'What exactly does Scoop do?',
    a:
      'We collect dog poo from the agreed areas of your garden. We offer ' +
      serviceSummary +
      '. ' +
      binCopy,
    link: services,
    keywords: 'service clean up pick up',
  },
  {
    id: 'area',
    topic: 'start',
    q: 'Do you cover my area?',
    a: features.coverage
      ? 'Try your full postcode on the areas page. If your district needs checking, include it in your quote request so we can look at your garden individually.'
      : 'Include your postcode in your quote request so we can check your district.',
    link: features.coverage ? ['Check my postcode', '/areas'] : quote,
    keywords: 'location local near me coverage where work',
  },
  {
    id: 'get-started',
    topic: 'start',
    q: 'How do I get started?',
    a: 'Tell us your postcode, how many dogs you have and roughly how big the garden is. Include any build-up, access details and which bin we can use. Choose a visit and add your contact details. A quote request doesn’t book a visit.',
    link: quote,
    keywords: 'information need sign up booking',
  },
  {
    id: 'one-off',
    topic: 'start',
    q: 'Can I book just one clean?',
    a: 'Yes. Choose a one-off clean and give us a rough idea of what’s on the lawn. You only book the visit you need.',
    link: ['Choose a one-off clean', '/get-a-quote?service=once'],
    show: once,
    keywords: 'single once',
  },
  {
    id: 'months',
    topic: 'start',
    q: 'What if it’s been months since the last clean?',
    a: 'Tell us roughly how long it’s been and which areas need attention. Choose “Heavy build-up” so we can assess a bigger clean. No need to count every poo.',
    link: ['Ask about the Big Scoop', '/get-a-quote?load=heavy'],
    keywords: 'neglected backlog overgrown reset long time',
  },
  {
    id: 'typical-visit',
    topic: 'visits',
    q: 'What does a visit include?',
    a: 'We work across the agreed garden areas, checking the accessible ground for dog poo. ' + binCopy,
    link: visits,
    keywords: 'process typical happen',
  },
  {
    id: 'grass',
    topic: 'visits',
    q: 'Can you clean artificial grass?',
    a: 'Mention the artificial grass when you ask for a quote. We’ll need to check the surface and what we can pick up before agreeing the clean.',
    link: quote,
    keywords: 'fake turf astroturf',
  },
  {
    id: 'surfaces',
    topic: 'visits',
    q: 'What about gravel, patios or decking?',
    a: 'List the surfaces you’d like us to check, including any loose stones or awkward corners. That helps us work out what’s accessible and agree the areas with you.',
    keywords: 'paving concrete paths stones',
  },
  {
    id: 'weather',
    topic: 'visits',
    q: 'What happens in bad weather?',
    a: 'If snow, flooding or other conditions could make access difficult or hide the poo, flag it with us. Check with us before assuming your visit has moved.',
    link: booking,
    keywords: 'rain ice storm wet',
  },
  {
    id: 'price',
    topic: 'prices',
    q: 'How is my price worked out?',
    a: 'We look at the number of dogs, garden size, layout, access and how often you’d like a visit. What’s already there matters too.',
    link: features.pricing ? ['Explore pricing', '/pricing'] : quote,
    keywords: 'cost how much charge quote rate',
  },
  {
    id: 'initial-cost',
    topic: 'prices',
    q: 'Why might the first clean cost more?',
    a: 'Several weeks of poo can take longer to find, collect and bag than a few days’ worth. A separate initial assessment helps us quote for that extra work.',
    link: ['Ask about an initial clean', '/get-a-quote?load=heavy'],
    keywords: 'reset first price',
  },
  {
    id: 'larger-garden',
    topic: 'prices',
    q: 'What if my garden is bigger than I thought?',
    a: 'Let us know about extra areas, steps or tricky access. Ask us to check that the quote covers everything you want cleaned before work starts.',
    link: contact,
    keywords: 'larger estimate changed',
  },
  {
    id: 'payment',
    topic: 'prices',
    q: 'How can I check payment details?',
    a: 'Ask which payment methods are available and when payment is due before you agree to a visit. Please keep card and bank details out of messages.',
    link: contact,
    keywords: 'pay cash card invoice billing',
  },
  {
    id: 'regular-or-once',
    topic: 'regular',
    q: 'How do regular cleans differ from a one-off?',
    a:
      'A subscription is for ' +
      cadence +
      ' visits to keep on top of the poo. A one-off covers a single agreed clean, with no further visits scheduled.',
    show: recurring && once,
    link: services,
    keywords: 'recurring plan',
  },
  {
    id: 'first-reset',
    topic: 'regular',
    q: 'Does my subscription include a garden reset?',
    a: policy.reset + ' Tell us how long it’s been since the last clean when you ask for a quote.',
    show: recurring,
    link: quote,
    keywords: 'first initial maintenance backlog',
  },
  {
    id: 'frequency',
    topic: 'regular',
    q: 'Can I change how often you visit?',
    a: 'Tell us which schedule you’d prefer and when you’d like to switch. Check availability and the price for the new frequency with us first.',
    link: change,
    show: recurring,
    keywords: 'weekly fortnightly recurring subscription',
  },
  {
    id: 'another-dog',
    topic: 'regular',
    q: 'What if I get another dog?',
    a: 'Tell us how many dogs now use the garden. That can change the amount to pick up, so ask us to check the schedule and price with you.',
    link: change,
    show: recurring,
    keywords: 'puppy extra more multiple subscription',
  },
  {
    id: 'at-home',
    topic: 'access',
    q: 'Do I need to be at home?',
    a: policy.access + ' If someone needs to let us through the house, mention that when you enquire.',
    link: visits,
    keywords: 'work out away present entry',
  },
  {
    id: 'locked',
    topic: 'access',
    q: 'What if my gate is locked?',
    a: 'Let us know how you’ll arrange access. If the gate will be locked on the day, get in touch to discuss the visit. Please don’t send keys or gate codes through the form.',
    link: booking,
    keywords: 'key lock entry',
  },
  {
    id: 'dog-outside',
    topic: 'access',
    q: 'Can my dog be outside during a visit?',
    a: 'Tell us if your dog is nervous around visitors. We’ll agree where they’ll be safe before we come through the gate.',
    keywords: 'pet puppy loose safety secure',
  },
  {
    id: 'unsafe',
    topic: 'access',
    q: 'What if the garden isn’t safe to enter?',
    a: 'Flag loose steps, blocked paths or other hazards before the visit. We need safe access to the agreed areas and your bin. Contact us to talk through any changes.',
    link: booking,
    keywords: 'unsafe dangerous cannot enter',
  },
  {
    id: 'where-poo-goes',
    topic: 'waste',
    q: 'Where does the poo go?',
    a: binCopy + ' The bags stay on your property. We don’t take them away.',
    keywords: 'take away remove removal collection rubbish off site',
  },
  {
    id: 'which-bin',
    topic: 'waste',
    q: 'Which bin should I use?',
    a:
      policy.bin +
      ' Check your local council’s guidance on bagged dog poo if you’re unsure which bin is suitable. Show us which one to use.',
    keywords: 'wheelie colour type council',
  },
  {
    id: 'no-bin',
    topic: 'waste',
    q: 'What if I don’t have a suitable bin?',
    a: 'Let us know before arranging a visit. We need to agree a suitable bin on your property first, including when your usual one is full.',
    link: contact,
    keywords: 'nowhere full space',
  },
  {
    id: 'other-waste',
    topic: 'waste',
    q: 'Do you collect other garden waste?',
    a: 'A Scoop clean covers dog poo. Leaves, grass cuttings and other garden rubbish are outside that service.',
    keywords: 'green litter cat',
  },
  {
    id: 'disinfect',
    topic: 'waste',
    q: 'Does a clean include disinfecting the garden?',
    a: 'The service described here covers picking up and bagging dog poo. Please don’t assume a surface has been sanitised after a visit.',
    keywords: 'sanitise disinfect spray deodorise washing',
  },
  {
    id: 'rearrange',
    topic: 'changes',
    q: 'How do I rearrange a visit?',
    a: 'Include the date of your visit and the dates that would suit you better. A message by itself doesn’t confirm a new date.',
    link: booking,
    keywords: 'reschedule move postpone holiday skip date',
  },
  {
    id: 'missed',
    topic: 'changes',
    q: 'What if a visit is missed?',
    a: 'Tell us which visit was missed and how long it’s been since the last clean. A longer gap may mean more to collect, so we’ll need to check the next clean with you.',
    link: booking,
    keywords: 'gap no show',
  },
  {
    id: 'cancel',
    topic: 'changes',
    q: 'Can I cancel my subscription?',
    a: 'Check your agreed terms for any notice period. To discuss ending regular visits, include your booking reference if you have one and your preferred last date. Ask for confirmation of the end date.',
    show: recurring,
    link: change,
    keywords: 'stop end pause membership recurring',
  },
  {
    id: 'concern',
    topic: 'changes',
    q: 'What if I’m unhappy with a clean?',
    a: 'Tell us the visit date, which part of the garden was affected and what happened. That gives us the details we need to look into it with you.',
    link: booking,
    keywords: 'complaint problem refund missed spot',
  },
  {
    id: 'contact',
    topic: 'changes',
    q: 'How do I contact Scoop?',
    a: 'Visit our contact page for available options. For help with an existing visit, choose the booking option. For a price, use the quote form so you can include the garden details.',
    link: contact,
    keywords: 'phone email message help',
  },
];
export const faqs = answers.filter((q) => q.show !== false);
export const directory = Object.entries(topics).flatMap(([id, label]) => {
  const items = faqs.filter((f) => f.topic === id);
  return items.length ? [{ id, label, items }] : [];
});
export const highlights = [
  'typical-visit',
  'where-poo-goes',
  'at-home',
  'one-off',
  'price',
  'area',
].flatMap((id) => faqs.filter((f) => f.id === id));
export const shortcuts = [
  ['area', 'Coverage'],
  ['price', 'Prices'],
  ['where-poo-goes', 'Which bin?'],
];
