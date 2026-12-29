import { describe, it } from 'bun:test';
import { equal } from './internal/test-utils';
import { iter, length, range } from '.';

describe('length', () => {
  it('should return length of range(10)', async function () {
    equal(length(range(10)), 10);
  });

  it('should return zero for empty range', async function () {
    equal(length(range(0)), 0);
  });

  it('should return one for single-element range', async function () {
    equal(length(range(1)), 1);
  });

  it('should return length of large range', async function () {
    equal(length(range(100)), 100);
  });

  it('should return zero for empty arrays and strings', async function () {
    equal(length([]), 0);
    equal(length(''), 0);
  });

  it('should count duplicate values and string characters', async function () {
    equal(length([1, 1, 2, 2, 2]), 5);
    equal(length('abc'), 3);
  });

  it('should consume the input iterator', async function () {
    const it = iter([1, 2, 3]);
    equal(length(it), 3);
    equal(it.toArray(), []);
  });
});
