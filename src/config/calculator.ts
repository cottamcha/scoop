export const assumptions = {
  days: 365,
  week: 7,
  months: 12,
  trips: 2,
  grams: { small: 50, medium: 100, large: 150 },
  seconds: 60,
  bagKg: 10,
  share: 1,
  lighter: 0.75,
  heavier: 1.25,
  busyWeekly: 14,
  resetDays: 14,
};
export type Size = keyof typeof assumptions.grams;
export const sizes = Object.keys(assumptions.grams) as Size[];
export const periods = { week: 'Week', month: 'Month', year: 'Year' };
export type Period = keyof typeof periods;
export const awards = [
  { min: 0, title: ['The casual', 'crapper'], colour: 'pink', art: 'guilty' },
  { min: 25, title: ['Number two', 'champion'], colour: 'yellow', art: 'champion' },
  { min: 60, title: ['The garden', 'menace'], colour: 'lime', art: 'proud' },
  { min: 120, title: ['Professional', 'pooper'], colour: 'orange', art: 'patrol' },
  { min: 220, title: ['The', 'poonami'], colour: 'pink', art: 'duo' },
];
export const quiz = {
  title: ['The Great British', 'Poo', 'calculator.'],
  steps: [
    'Who’s on the lawn?',
    'How big are they?',
    'How many poos land in the garden?',
    'How often do you scoop?',
    'What’s out there now?',
  ],
  art: ['happy', 'run', 'proud', 'scoop', 'duo'],
  shares: [
    [1, 'All'],
    [0.75, 'Most'],
    [0.5, 'Half'],
    [0.25, 'Some'],
    [0, 'None'],
  ],
  intervals: [
    [1, 'Every day'],
    [3, 'Every few days'],
    [7, 'Weekly'],
    [14, 'Fortnightly'],
    [0, 'No set routine'],
  ],
  preview:
    'See how much lands on the lawn, count the hours spent scooping and collect your dog’s trading card.',
  cta: 'Find your dog’s poo footprint',
  alternative: 'Ask about a clean to suit your garden.',
  none: 'No regular garden build-up in this estimate.',
  weekly: 'Consider a weekly visit to keep the lawn clear between games.',
  fortnightly: 'A fortnightly visit could suit this lighter garden use.',
  reset: 'Ask about an initial reset for the existing build-up.',
} as const;
