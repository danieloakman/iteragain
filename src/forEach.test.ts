import { describe, it } from 'bun:test';
import { equal, expectType, assert, throws } from './internal/test-utils';
import { filter, forEach, pipe, range, shuffle } from '.';

describe('forEach', () => {
  it('collects all elements via callback', async function () {
    const arr: number[] = [];
    forEach(range(10), n => arr.push(n));
    equal(arr, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it('asserts each element is greater than 5 after shuffle and filter in pipe', async function () {
    pipe(
      range(10),
      shuffle,
      filter(n => n > 5),
      expectType<IterableIterator<number>>,
      forEach(n => assert(n > 5)),
    );
  });

  it('should not call the callback for empty input', async function () {
    let calls = 0;
    forEach([] as number[], () => calls++);
    equal(calls, 0);
  });

  it('should work curried in a pipe', async function () {
    const arr: number[] = [];
    pipe(
      range(3),
      forEach(n => arr.push(n)),
    );
    equal(arr, [0, 1, 2]);
  });

  it('should stop iterating when the callback throws', async function () {
    const seen: number[] = [];
    throws(
      () =>
        forEach([1, 2, 3], n => {
          seen.push(n);
          if (n === 2) throw new Error('forEach boom');
        }),
      /forEach boom/,
    );
    equal(seen, [1, 2]);
  });
});
