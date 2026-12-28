import { describe, it } from 'bun:test';
import { equal, expectType } from './internal/test-utils';
import { filter, map, pipe, toArray } from '.';

describe('pipe', () => {
  it('returns the result of a single function', async function () {
    equal(
      pipe(5, n => n * 2),
      10,
    );
  });

  it('applies functions from left to right', async function () {
    equal(
      pipe(
        2,
        n => n * 3,
        n => n + 1,
      ),
      7,
    );
    equal(
      pipe(
        'abc',
        s => s.toUpperCase(),
        s => s.length,
      ),
      3,
    );
  });

  it('works with curried iterator functions', async function () {
    const result = pipe(
      [1, 2, 3],
      map(n => n * 2),
      filter(n => n > 2),
      toArray,
    );
    expectType<number[]>(result);
    equal(result, [4, 6]);
  });
});
