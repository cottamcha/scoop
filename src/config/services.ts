export const services = [
  {
    id: 'weekly',
    name: 'Weekly',
    title: 'Weekly garden cleaning',
    detail:
      'For busy weeks and gardens that get plenty of use. We visit once a week, so there’s less to dodge on the way to the washing line.',
    art: 'calendar',
    enabled: true,
  },
  {
    id: 'fortnightly',
    name: 'Fortnightly',
    title: 'Fortnightly garden cleaning',
    detail:
      'A visit every two weeks. A good fit for lighter garden use, or if you’re happy to pick up the odd extra in between.',
    art: 'flower',
    enabled: true,
  },
  {
    id: 'once',
    name: 'One-off',
    title: 'One-off garden clean',
    detail:
      'Getting ready for a barbecue? Or has it been a while? Ask for a single clean and tell us roughly how much has built up. No judgement here.',
    art: 'scoop',
    enabled: true,
  },
  {
    id: 'multi',
    name: 'Multi-dog',
    title: 'Multi-dog households',
    detail:
      'Tell us how many dogs share the garden. You can choose the same visit options as a one-dog household.',
    art: 'happy',
    enabled: true,
  },
] as const;
export const available = services.filter((s) => s.enabled);
export const frequencies = available.filter((s) => s.id !== 'multi');
export const gardens = [
  { id: 'small', name: 'Small', detail: 'A courtyard or a little patch of grass' },
  { id: 'medium', name: 'Medium', detail: 'A lawn with room to play fetch' },
  { id: 'large', name: 'Large', detail: 'A long lawn or several garden areas' },
];
export const binCopy =
  'We securely bag the dog poo and put it in your own designated bin on your property.';

export const regular = frequencies.filter((f) => f.id !== 'once');
export const once = frequencies.some((f) => f.id === 'once');
export const cadence = regular.map((f) => f.name.toLowerCase()).join(' or ');
export const serviceSummary = [regular.length ? 'regular visits' : '', once ? 'one-off cleans' : '']
  .filter(Boolean)
  .join(' and ');
export const serviceChoice =
  regular.length && once
    ? 'a regular subscription or a one-off clean'
    : once
      ? 'a one-off clean'
      : 'a ' + cadence + ' subscription';
export const policy = {
  access: 'We agree which parts of the garden to check and how to get in before we visit.',
  reset:
    'Regular visits cover the usual build-up between agreed cleans. We assess any existing build-up separately.',
  bin: 'We need a suitable bin on your property with room for the sealed bags.',
};
export const scoops = [
  {
    id: 'regular',
    name: 'The Regular Scoop',
    detail: 'A ' + cadence + ' subscription for the poo that builds up between visits.',
    art: 'calendar',
    colour: 'yellow',
    link: '/services#' + regular[0]?.id,
    active: regular.length > 0,
  },
  {
    id: 'single',
    name: 'The One-Off Scoop',
    detail: 'A single garden clean when you need a hand. No regular visits.',
    art: 'scoop',
    colour: 'pink',
    link: '/get-a-quote?service=once',
    active: once,
  },
  {
    id: 'reset',
    name: 'The Big Scoop',
    detail:
      'A bigger build-up? Ask for an initial reset to be assessed separately, even if you want regular visits afterwards.',
    art: 'duo',
    colour: 'lime',
    link: '/get-a-quote?load=heavy',
    active: frequencies.length > 0,
  },
].filter((s) => s.active);
