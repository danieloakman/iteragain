import { describe, it } from 'bun:test';
import { equal, assert } from './internal/test-utils';
import { count, includes, iter, map, pipe, range } from '.';

describe('includes', () => {
  it('returns true when value is in range', async function () {
    equal(includes(range(10), 5), true);
  });

  it('returns false when value is not in range', async function () {
    equal(includes(range(10), 10), false);
  });

  it('pipe includes finds 1 in random sequence', async function () {
    assert(
      pipe(
        count(),
        map(() => Math.floor(Math.random() * 1000) + 1),
        includes(1),
      ),
    );
  });

  it('should return false for empty input', async function () {
    equal(includes([], 1), false);
  });

  it('should find falsy values using strict equality', async function () {
    equal(includes([0, ''], 0), true);
    equal(includes([0, ''], ''), true);
    equal(includes([NaN], NaN), false);
  });

  it('should stop at the first match and leave remaining values unconsumed', async function () {
    const it = iter([1, 2, 3, 4]);
    equal(includes(it, 2), true);
    equal(it.toArray(), [3, 4]);
  });
});
