const groups = [
  ['waste', 'rubbish', 'disposal', 'bin', 'bins', 'refuse', 'trash'],
  ['cancel', 'cancellation', 'cancellations', 'cancelling', 'cancelled', 'unsubscribe'],
  ['subscription', 'subscriptions', 'recurring', 'membership', 'regular'],
  ['price', 'prices', 'cost', 'pricing', 'costs', 'charge', 'charges'],
  ['dog', 'dogs', 'puppy', 'pup'],
  ['visit', 'visits', 'appointment', 'appointments'],
  ['area', 'areas', 'postcode', 'postcodes', 'coverage', 'cover'],
  ['reschedule', 'rearrange', 'move'],
  ['sanitise', 'sanitize', 'disinfect', 'disinfecting'],
  ['oneoff', 'single', 'once'],
  ['clean', 'cleans', 'cleaning'],
  ['garden', 'gardens', 'yard'],
];
const synonyms = new Map(groups.flatMap((words) => words.map((word) => [word, words[0]] as const)));
const filler = new Set(
  'a an my the do does i we you me is are what how can about to for in at of your and with need please it'.split(
    ' ',
  ),
);
export function terms(text: string) {
  const words =
    text
      .toLowerCase()
      .replace(/one[ ‑-]off/g, 'oneoff')
      .replace(/[’']/g, '')
      .match(/[a-z0-9]+/g) || [];
  const useful = words.filter((w) => !filler.has(w));
  return (useful.length ? useful : words).map((w) => synonyms.get(w) || w);
}
export function matches(words: string[], query: string[]) {
  return query.every((q) => words.some((w) => w.startsWith(q)));
}
