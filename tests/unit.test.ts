import { terms, matches } from '../src/utils/faq';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { postcode } from '../src/utils/postcode';
import { estimate, pounds } from '../src/utils/pricing';
import { pricing } from '../src/config/pricing';
import { calculate } from '../src/utils/calculator';
import type { Location } from '../src/config/coverage';

test('normalise full postcodes and reject malformed ones', () => {
  for (const raw of ['sw1a1aa', 'SW1A   1aa', ' sw1A 1AA '])
    assert.equal(postcode(raw)?.value, 'SW1A 1AA');
  for (const raw of ['W1A 1AA', 'M1 1AE', 'B33 8TH', 'CR2 6XH', 'DN55 1PT', 'GIR 0AA', 'EC1A 1BB'])
    assert.equal(postcode(raw, [])?.status, 'confirm', raw);
  for (const raw of ['', 'W1', 'SW1A 1CI', 'M1!1AA', '12345', 'SW2 0OO', 'QW 78AA', 'SW1A1AAA'])
    assert.equal(postcode(raw), null, raw);
});
test('coverage is explicit, district exact, conflicts need checking', () => {
  const l: Location = {
    name: 'Test',
    kind: 'town',
    intro: '',
    details: '',
    districts: ['M1'],
    status: 'covered',
  };
  assert.equal(postcode('M1 1AA', [l])?.status, 'covered');
  assert.equal(postcode('M11 1AA', [l])?.status, 'confirm');
  assert.equal(postcode('M11 1AA', [l], true)?.status, 'outside');
  assert.equal(postcode('M11 1AA', [], true)?.status, 'confirm');
  assert.equal(postcode('M1 1AA', [l, { ...l, status: 'outside' }])?.status, 'confirm');
});
test('pricing modes and unavailable amounts', () => {
  const demo = { ...pricing, mode: 'demo' as const };
  assert.equal(estimate(2, 'weekly', 'medium', { ...pricing, mode: 'enquiry' }), null);
  assert.equal(estimate(2, 'weekly', 'medium', demo), 1550);
  assert.equal(estimate(3, 'once', 'large', demo), 4100);
  assert.equal(estimate(1, 'fortnightly', 'small', demo), 1500);
  assert.equal(estimate(1, 'unknown', 'small', demo), null);
  assert.equal(estimate(0, 'once', 'large', demo), null);
  assert.equal(estimate(1, 'weekly', 'medium', { ...pricing, mode: 'live', live: null }), null);
  assert.equal(pounds(1550), '£15.50');
});
test('annual estimates and conversions', () => {
  assert.deepEqual(calculate(1, 2, 100, 60), {
    week: 14,
    month: 730 / 12,
    year: 730,
    kg: 73,
    minutes: 730,
    hours: 730 / 60,
    bags: 7.3,
  });
  const result = calculate(3, 4, 250, 30);
  assert.equal(result.minutes, 2190);
  assert.equal(result.year, 4380);
  assert.equal(result.kg, 1095);
  assert.throws(() => calculate(-1, 2, 10, 5));
});

import { gardenEstimate } from '../src/utils/garden';
import { assess } from '../src/utils/pricing';
test('garden shares, backlog, cleaning cycle and awards stay independent', () => {
  const data = { dogs: 2, trips: 2, share: 0.5, grams: 100, seconds: 60, interval: 7, backlog: 10 };
  const first = gardenEstimate(data),
    second = gardenEstimate({ ...data, interval: 3 });
  assert.equal(first.total.year, 1460);
  assert.equal(first.year.deposits, 730);
  assert.equal(first.year.kg, 73);
  assert.equal(first.week.minutes, 14);
  assert.equal(first.between?.deposits, 14);
  assert.equal(second.between?.deposits, 6);
  assert.equal(second.backlog?.deposits, 20);
  assert.deepEqual(first.year, second.year);
  assert.equal(gardenEstimate({ ...data, grams: 50 }).year.kg, 36.5);
  assert.equal(gardenEstimate({ ...data, share: 0 }).year.kg, 0);
  assert.equal(gardenEstimate({ ...data, backlog: null }).backlog, null);
  assert.equal(gardenEstimate({ ...data, backlog: 0 }).backlog?.kg, 0);
  assert.equal(gardenEstimate({ ...data, backlog: 14 }).reset, true);
  assert.throws(() => gardenEstimate({ ...data, share: 1.1 }));
  assert.notEqual(first.award, gardenEstimate({ ...data, grams: 400 }).award);
});
test('initial and revised scope cannot be priced as routine visits', () => {
  const v = { dogs: 2, garden: 'medium', service: 'weekly', layout: 'simple', load: 'clear' };
  const demo = { ...pricing, mode: 'demo' as const };
  const initial = assess({ ...v, load: 'heavy' }, demo);
  assert.equal(initial.maintenance, 1550);
  assert.equal(initial.firstReview, true);
  assert.equal(initial.oneOff, null);
  for (const load of ['unknown', 'missed', 'heavy'])
    assert.equal(assess({ ...v, load, service: 'once' }, demo).oneOff, null);
  for (const layout of ['extra', 'difficult', 'unknown'])
    assert.equal(assess({ ...v, layout }, demo).maintenance, null);
  assert.equal(assess({ ...v, dogs: 99, service: 'once' }, demo).oneOff, null);
  assert.equal(assess({ ...v, dogs: 7 }, demo).maintenance, null);
  assert.equal(assess({ ...v, dogs: 4, service: 'fortnightly' }, demo).maintenance, null);
  assert.equal(assess({ ...v, service: 'once' }, demo).oneOff, 3550);
  assert.equal(assess(v, { ...demo, demo: { ...demo.demo, minimum: 2000 } }).maintenance, 2000);
  assert.equal(assess(v, { ...demo, mode: 'live', live: demo.demo }).maintenance, null);
});

test('help search normalises phrases and checks every significant term', () => {
  const check = (entry: string, query: string) => matches(terms(entry), terms(query));
  assert.ok(check('Waste & bins', 'rubbish'));
  assert.ok(check('Cancel my subscription', 'cancelling membership'));
  assert.ok(check('Can I book a one-off clean?', 'single clean'));
  assert.ok(check('Rain or snow', 'RAIN'));
  assert.ok(!check('Garden visits', 'garden gate'));
  assert.ok(check('Garden visits', '   '));
});
