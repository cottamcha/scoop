import { binCopy, frequencies } from '../config/services';
export const faqs = [
  ['Our cleaning process', 'What does a visit include?', 'We check the garden for dog poo. ' + binCopy],
  [
    'Waste disposal',
    'Where does the poo go?',
    binCopy + ' Please let us know which suitable bin to use and make sure there’s room in it.',
  ],
  [
    'Garden access',
    'Do I need to be at home?',
    'We need a way into the garden and access to your bin. Tell us about your gate or whether someone needs to let us through. We’ll agree the details with you.',
  ],
  [
    'Scheduling',
    'Can I book a single clean?',
    'Yes. Choose a one-off clean in your quote request and tell us about the current condition of the garden.',
  ],
  [
    'Pricing',
    'How much will it cost?',
    'We use your garden size, number of dogs and visit frequency to put together a personal quote.',
  ],
  [
    'Pricing',
    'Does a subscription cover an existing build-up?',
    'Regular visits are for maintenance. Tell us what’s there already so we can assess any initial reset separately.',
  ],
  [
    'Getting started',
    'What do I need to get started?',
    'Have your postcode, a rough idea of your garden size and details of your garden access and bin handy.',
  ],
  [
    'Dogs and pets',
    'Can my dog be outside while you visit?',
    'Tell us about your dog when you enquire so we can discuss arrangements before a visit.',
  ],
  [
    'Service areas',
    'How can I check my area?',
    'Use the postcode check on our areas page. If your district needs confirmation, include your postcode in a quote request.',
  ],
  [
    'Garden access',
    'What if I don’t have a suitable bin?',
    'We need a suitable bin on your property for the bagged waste. Let us know if you’re unsure so we can discuss it before arranging a visit.',
  ],
  [
    'Scheduling',
    'What if I need to change a visit?',
    'Get in touch to discuss your dates and what’s possible for your garden.',
  ],
].filter(
  ([_, question]) =>
    question !== 'Can I book a single clean?' || frequencies.some((s) => s.id === 'once'),
);
