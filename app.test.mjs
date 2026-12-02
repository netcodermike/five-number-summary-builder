import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readSample, summarize } from './app.mjs';

test('parses signed and fractional observations while rejecting malformed text', () => {
  assert.deepEqual(readSample(' 1.5, -.2\n +3e1 '), [1.5, -.2, 30]);
  assert.throws(() => readSample('3; 6; 9'), RangeError);
});

test('linear and split medians yield distinct quartiles for an odd sample', () => {
  const values = [12, 9, 3, 8, 5, 6, 7];
  assert.deepEqual(['linear', 'halves'].map(rule => {
    const { q1, median, q3 } = summarize(values, rule);
    return [q1, median, q3];
  }), [[5.5, 7, 8.5], [5, 7, 9]]);
});

test('observed maximum is preserved even when the upper whisker stops before an outlier', () => {
  const result = summarize([5, 6, 8, 8, 9, 10, 21], 'linear');
  assert.equal(result.high, 10);
  assert.equal(result.max, 21);
  assert.deepEqual(result.outliers, [21]);
});

test('zero spread leaves coincident whiskers', () => {
  const { range, low, high, outliers } = summarize([3, 3, 3, 3], 'halves');
  assert.deepEqual([range, low, high, outliers], [0, 3, 3, []]);
});
