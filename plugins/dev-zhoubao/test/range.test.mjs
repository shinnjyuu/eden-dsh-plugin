import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addDays, endOfWeek, resolveRange, startOfWeek, todayInZone } from '../weekly.js';

/** 2026-12-04 10:00 in +08:00, a Friday. */
const friday = new Date('2026-12-04T02:00:00.000Z');

test('week boundaries follow the Monday-first East-8 calendar', () => {
  assert.equal(todayInZone(friday), '2026-12-04');
  assert.equal(startOfWeek('2026-12-04'), '2026-11-30');
  assert.equal(endOfWeek('2026-12-04'), '2026-12-06');
  assert.equal(startOfWeek('2026-12-06'), '2026-11-30');
  assert.equal(addDays('2026-11-30', 4), '2026-12-04');
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
});

test('the default range is this week through today', () => {
  assert.deepEqual(resolveRange('', friday), {
    preset: 'this-week', since: '2026-11-30', until: '2026-12-04', label: '本周 2026-11-30 ～ 2026-12-04', assumed: false,
  });
  assert.deepEqual(resolveRange('本周', friday), resolveRange('', friday));
});

test('named presets resolve to closed ranges', () => {
  assert.deepEqual(resolveRange('上周', friday), {
    preset: 'last-week', since: '2026-11-23', until: '2026-11-29', label: '上周 2026-11-23 ～ 2026-11-29', assumed: false,
  });
  assert.deepEqual(resolveRange('近7天', friday), {
    preset: 'last-7', since: '2026-11-28', until: '2026-12-04', label: '近 7 天 2026-11-28 ～ 2026-12-04', assumed: false,
  });
  assert.deepEqual(resolveRange('本月', friday), {
    preset: 'this-month', since: '2026-12-01', until: '2026-12-04', label: '本月 2026-12-01 ～ 2026-12-04', assumed: false,
  });
});

test('explicit date input wins over presets', () => {
  assert.deepEqual(resolveRange('2026-11-30~2026-12-04', friday), {
    preset: 'custom', since: '2026-11-30', until: '2026-12-04', label: '2026-11-30 ～ 2026-12-04', assumed: false,
  });
  assert.deepEqual(resolveRange('2026/11/30~2026/12/4', friday), resolveRange('2026-11-30~2026-12-04', friday));
  assert.deepEqual(resolveRange('2026-12-04', friday), {
    preset: 'day', since: '2026-12-04', until: '2026-12-04', label: '当天 2026-12-04 ～ 2026-12-04', assumed: false,
  });
  // A reversed pair is swapped instead of rejected.
  assert.equal(resolveRange('2026-12-04~2026-11-30', friday).since, '2026-11-30');
});

test('free-form notes keep their preset and mark a guessed range', () => {
  assert.equal(resolveRange('上周的活主要在前端', friday).preset, 'last-week');
  assert.equal(resolveRange('帮我总结一下', friday).preset, 'this-week');
  assert.equal(resolveRange('帮我总结一下', friday).assumed, true);
  assert.equal(resolveRange('', friday).assumed, false);
});

test('the East-8 day rolls over before UTC does', () => {
  const lateUtc = new Date('2026-12-04T17:00:00.000Z');
  assert.equal(todayInZone(lateUtc), '2026-12-05');
  assert.deepEqual(resolveRange('', lateUtc), {
    preset: 'this-week', since: '2026-11-30', until: '2026-12-05', label: '本周 2026-11-30 ～ 2026-12-05', assumed: false,
  });
});

test('impossible dates and malformed pairs are rejected', () => {
  assert.throws(() => resolveRange('2026-02-30', friday), RangeError);
  assert.throws(() => resolveRange('2026-11-30~2026-13-01', friday), RangeError);
});
