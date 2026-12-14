import { pricing, workload } from '../config/pricing';
export function estimate(dogs: number, service: string, garden: string, config = pricing) {
  const rates = config.mode === 'enquiry' ? null : config[config.mode];
  if (!rates || !Number.isSafeInteger(dogs) || dogs < 1) return null;
  const parts = [rates.base[service], rates.extraDog, rates.garden[garden], rates.minimum];
  if (parts.some((n) => !Number.isSafeInteger(n) || n < 0) || rates.minimum < 1) return null;
  const total = parts[0] + parts[1] * (dogs - 1) + parts[2];
  return Number.isSafeInteger(total) && total > 0 ? Math.max(total, rates.minimum) : null;
}
export const pounds = (pence: number) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(pence / 100);

export interface Scope {
  dogs: number;
  service: string;
  garden: string;
  load: string;
  layout: string;
}
export function assess(v: Scope, config = pricing) {
  const { dogs, service, garden, load, layout } = v;
  const interval = service === 'weekly' || service === 'fortnightly' ? workload.days[service] : 0;
  const valid =
    Number.isInteger(dogs) &&
    dogs >= 1 &&
    dogs <= 99 &&
    ['small', 'medium', 'large'].includes(garden) &&
    workload.loads.some((l) => l.id === load);
  const manual =
    !valid || dogs > workload.maxDogs || layout !== 'simple' || dogs * interval > workload.maxDogDays;
  const rate =
    manual || (config.mode === 'live' && !workload.approved)
      ? null
      : estimate(dogs, service, garden, config);
  const reset = load !== 'clear';
  // A recurring amount never prices the first visit. Unknown or expanded scope needs a review.
  return {
    maintenance: interval ? rate : null,
    oneOff: service === 'once' && ['clear', 'normal'].includes(load) ? rate : null,
    firstReview: reset || manual || !interval,
    message: manual
      ? interval && reset
        ? workload.initial + ' · ' + workload.manual
        : workload.manual
      : service === 'once'
        ? workload.single
        : reset
          ? workload.initial
          : workload.routine,
  };
}
