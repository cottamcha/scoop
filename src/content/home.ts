import { serviceChoice, regular, once } from '../config/services';
export const home = {
  eyebrow: 'The dog poo clean-up service',
  headline: ['They poop.', 'We scoop.'],
  intro: 'Less time picking up dog poo. More time enjoying your garden. Choose ' + serviceChoice + '.',
  ticker: [
    'Less poo. More play.',
    'Fresh grass. Happy humans.',
    'We give a scoop.',
    'Gardens are for living.',
  ],
  title: ['Your dog.', 'Your garden.', 'Our problem.'],
  explanation:
    'The muddy paws, the stolen socks, the welcome home. You’d miss them all. The daily patrol of the lawn? We can take that one.',
  benefit: 'Your garden, back in play.',
  body: 'A kickabout with the kids. A cuppa in the sun. Whether you’re short on time or bending down is a struggle, there’s one less job between you and the outdoors.',
  frequency: regular.length && once ? 'One visit or a regular hand?' : 'Your visit options.',
  prices: 'The price depends on your garden, the number of dogs and how often we visit.',
  calculator: 'Small dog. Big numbers.',
  area: 'Do we scoop near you?',
  faq: 'Before we visit.',
  final: 'Retire from poo patrol.',
};
