import { regular, once, binCopy, policy, serviceSummary } from '../config/services';
export const contact = {
  intro: 'Questions about your garden? Need a hand choosing a clean? We’re all ears.',
  preview: 'Preview only. Try sample details. Messages can’t be sent yet.',
  checked: 'Preview only. Your entries look fine. Nothing has been sent.',
  privacy: 'Please leave out gate codes, payment details and sensitive information.',
  submit: 'Send it our way',
  test: 'Check my message',
  busy: 'Sending your message…',
  error:
    'We couldn’t confirm receipt. Your message is still here. Check your connection and try again.',
  success: 'Message scooped!',
  receipt: 'We’ve received your message. Any booking or service changes still need to be agreed.',
  invalid: {
    customer: 'Enter your name.',
    email: 'Enter a valid email address, like name@example.com.',
    type: 'Choose what your message is about.',
    message: 'Tell us a little about your enquiry.',
    limit: 'Please shorten this entry.',
  },
};
export const types = [
  {
    id: 'question',
    label: 'I’ve got a question',
    hint: 'For quick answers about visits, prices and bins,',
    link: ['browse our FAQs', '/faqs'],
  },
  {
    id: 'regular',
    label: 'Regular cleans',
    extra: 'postcode',
    hint: 'For a price based on your dogs and garden,',
    link: [
      'start a quote',
      regular.length === 1 ? '/get-a-quote?service=' + regular[0].id : '/get-a-quote',
    ],
    available: regular.length > 0,
  },
  {
    id: 'once',
    label: 'I need a one-off clean',
    extra: 'postcode',
    hint: 'Ready for a price?',
    link: ['Get a one-off quote', '/get-a-quote?service=once'],
    available: once,
  },
  {
    id: 'booking',
    label: 'An existing booking',
    extra: 'reference',
    hint: 'Include the date of your visit and what you need help with.',
  },
  {
    id: 'change',
    label: 'Change my service',
    extra: 'reference',
    hint: 'Tell us what you’d like to change and when. Changes need confirmation.',
  },
  { id: 'other', label: 'Something else', hint: 'Tell us what’s on your mind.' },
].filter((t) => t.available !== false);
export const limits = { customer: 80, email: 254, postcode: 10, reference: 60, message: 1500 };
export const reassurance = [
  {
    art: 'calendar',
    title: 'Your kind of clean',
    copy:
      'We offer ' +
      serviceSummary +
      '. ' +
      (regular.length ? policy.reset : 'Tell us about any existing build-up.'),
  },
  { art: 'gate', title: 'Through the gate', copy: policy.access },
  { art: 'bin', title: 'Bagged and binned', copy: binCopy },
];
