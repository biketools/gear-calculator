import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gearInches, speed, totalRange, derailleurCapacity, stepPercent } from '../src/gearing.js';

const near = (a, b, eps = 0.01) => assert.ok(Math.abs(a - b) < eps, `${a} is not within ${eps} of ${b}`);

test('gearInches: 40x16 on a 2234mm tire is about 70"', () => {
  near(gearInches(2234, 40, 16), 69.99, 0.05);
});

test('gearInches: a 1:1 ratio equals tire diameter in inches', () => {
  near(gearInches(2105, 1, 1), 2105 / Math.PI / 25.4);
});

test('speed: 40x16, 2234mm, 90rpm is about 18.7 mph and 30.2 km/h', () => {
  near(speed(2234, 40, 16, 90, 'mph'), 18.74, 0.02);
  near(speed(2234, 40, 16, 90, 'km/h'), 30.15, 0.02);
});

test('totalRange: highest gear over lowest gear, as a percent', () => {
  // 40x11 vs 40x46 -> 46/11 = 418%
  assert.equal(totalRange(2234, [40], [11, 46]), 418);
});

test('totalRange: more than one chainring widens the range', () => {
  assert.equal(totalRange(2234, [30, 50], [11, 34]), Math.round(((50 / 11) / (30 / 34)) * 100));
});

test('derailleurCapacity: ring spread plus cog spread', () => {
  assert.equal(derailleurCapacity([50, 34], [11, 34]), 16 + 23);
  assert.equal(derailleurCapacity([40], [11, 46]), 35);
});

test('stepPercent: jump between adjacent cogs', () => {
  assert.equal(stepPercent(13, 11), 18);
  assert.equal(stepPercent(46, 40), 15);
});

import { WHEEL_SIZES, wheelCircumference, TIRE_WIDTH_MIN, TIRE_WIDTH_MAX } from '../src/gearing.js';

test('WHEEL_SIZES: ISO bead seat diameters', () => {
  const bsd = Object.fromEntries(WHEEL_SIZES.map((w) => [w.id, w.bsd]));
  assert.deepEqual(bsd, { 16: 305, 18: 355, 20: 406, 24: 507, 26: 559, '650b': 584, '700c': 622, 27: 630, 32: 686 });
});

test('wheelCircumference: 700c matches common rolling-circumference charts within 1%', () => {
  const charts = { 25: 2105, 28: 2136, 32: 2168, 38: 2200, 45: 2234, 50: 2281 };
  for (const [w, mm] of Object.entries(charts)) {
    const est = wheelCircumference(622, +w);
    assert.ok(Math.abs(est - mm) / mm < 0.01, `${w}mm: estimated ${est}, chart ${mm}`);
  }
});

test('wheelCircumference: grows with width and with bead seat diameter', () => {
  for (let w = TIRE_WIDTH_MIN; w < TIRE_WIDTH_MAX; w++) {
    assert.ok(wheelCircumference(622, w + 1) > wheelCircumference(622, w));
  }
  assert.ok(wheelCircumference(686, 45) > wheelCircumference(622, 45));
});

test('wheelCircumference: stays physical at the extremes', () => {
  // A 5" tire on a 26" rim: outer diameter should be roughly BSD + 2 * width.
  const od = wheelCircumference(559, 127) / Math.PI;
  assert.ok(Math.abs(od - (559 + 2 * 127)) < 2);
  // Smallest wheel with the narrowest tire is still sensible.
  assert.ok(wheelCircumference(305, 20) > 1000);
});
