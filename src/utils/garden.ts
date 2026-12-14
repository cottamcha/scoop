import { calculate } from './calculator';
import { assumptions as a, awards, type Period } from '../config/calculator';
export interface Answers {
  dogs: number;
  trips: number;
  grams: number;
  seconds: number;
  share: number;
  interval: number;
  backlog: number | null;
}
export function gardenEstimate(v: Answers) {
  const total = calculate(v.dogs, v.trips, v.grams, v.seconds);
  if (
    !Number.isFinite(v.share) ||
    v.share < 0 ||
    v.share > 1 ||
    !Number.isInteger(v.interval) ||
    v.interval < 0 ||
    (v.backlog !== null && (!Number.isInteger(v.backlog) || v.backlog < 0))
  )
    throw new RangeError('Check garden inputs');
  const daily = v.dogs * v.trips * v.share;
  function forDays(days: number) {
    const deposits = daily * days,
      kg = (deposits * v.grams) / 1000,
      minutes = (deposits * v.seconds) / 60;
    return { deposits, kg, low: kg * a.lighter, high: kg * a.heavier, minutes, hours: minutes / 60 };
  }
  const year = forDays(a.days),
    week = forDays(a.week),
    month = forDays(a.days / a.months);
  const frequency: 'none' | 'weekly' | 'fortnightly' = !daily
    ? 'none'
    : week.deposits >= a.busyWeekly
      ? 'weekly'
      : 'fortnightly';
  return {
    total,
    year,
    week,
    month,
    frequency,
    // The current backlog replaces, never adds to, a typical clean-up cycle.
    backlog: v.backlog === null ? null : forDays(v.backlog),
    between: v.interval ? forDays(v.interval) : null,
    reset: daily > 0 && v.backlog !== null && v.backlog >= a.resetDays,
    award: awards.filter((x) => year.kg >= x.min).at(-1) ?? awards[0],
  };
}
export const round = (n: number) =>
  n.toLocaleString('en-GB', { maximumFractionDigits: n > 0 && n < 10 ? 1 : 0 });
export const periodOf = (value: string): Period =>
  value === 'week' || value === 'month' ? value : 'year';
