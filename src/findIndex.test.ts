import { describe, it } from 'bun:test';
import { equal, throws } from './internal/test-utils';
import { findIndex, iter, pipe, range } from '.';

describe('findIndex', () => {
  it('returns index of matching element in range', async function () {
    equal(
      findIndex(range(10), n => n === 5),
      5,
    );
  });

  it('returns -1 when no match', async function () {
    equal(
      findIndex(range(10), n => n === 10),
      -1,
    );
  });

  it('finds index via pipe on sliced range', async function () {
    equal(
      pipe(
        range(5, 10),
        findIndex(n => n === 8),
      ),
      3,
    );
  });

  it('should return -1 for empty input', async function () {
    equal(
      findIndex([] as number[], () => true),
      -1,
    );
  });

  it('should return the index of the first matching duplicate', async function () {
    equal(
      findIndex([1, 2, 1, 2], n => n === 2),
      1,
    );
  });

  it('should stop at the match and leave remaining values unconsumed', async function () {
    const it = iter([10, 20, 30, 40]);
    equal(
      findIndex(it, n => n === 30),
      2,
    );
    equal(it.toArray(), [40]);
  });

  it('should propagate errors from the predicate', async function () {
    throws(
      () =>
        findIndex([1, 2], n => {
          if (n === 2) throw new Error('findIndex boom');
          return false;
        }),
      /findIndex boom/,
    );
  });
});
