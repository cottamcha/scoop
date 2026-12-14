import { binCopy, policy, cadence, serviceChoice } from '../config/services';
export const visit = {
  title: ['From poo', 'to phew.'],
  intro: 'One less job between you and the first cuppa of the weekend.',
  start: 'Getting started',
  booking: [
    'Check your postcode',
    'Tell us about your dogs',
    'Describe your garden and any build-up',
    'Choose ' + serviceChoice,
  ],
  price: 'We use your answers to work out a price. A quote request doesn’t book a visit.',
  before: 'Before we arrive',
  checklist: [
    'Tell us which areas to check and how to get in.',
    'Let us know about gates, steps and tricky corners.',
    'Agree where your dogs will be safe during the visit.',
    'Show us a suitable bin on your property with space for the bags.',
  ],
  work: 'The dirty work.',
  process: [
    'We enter the agreed garden area.',
    'We check the accessible ground, working across the garden one section at a time.',
    binCopy,
  ],
  play: 'That’s your weekend back.',
  reward:
    'A game of fetch before breakfast. A kickabout with the kids. Or a quiet ten minutes on the back step, just the two of you.',
  repeat: 'Keeping it clean.',
  regular: 'A ' + cadence + ' visit helps stop poo piling up. ' + policy.reset,
};
