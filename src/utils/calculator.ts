import { assumptions as a } from '../config/calculator';
export function calculate(dogs: number, trips: number, grams: number, seconds: number) {
  if (
    ![dogs, trips, grams, seconds].every((v) => Number.isFinite(v) && v > 0) ||
    !Number.isInteger(dogs)
  )
    throw new RangeError('Check your estimates');
  const daily = dogs * trips,
    year = daily * a.days,
    kg = (year * grams) / 1000,
    minutes = (year * seconds) / 60;
  return {
    week: daily * a.week,
    month: year / a.months,
    year,
    kg,
    minutes,
    hours: minutes / 60,
    bags: kg / a.bagKg,
  };
}
