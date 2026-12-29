import { describe, it } from 'bun:test';
import { equal, throws } from './internal/test-utils';
import { REDUCE_EMPTY_ERROR } from './internal/emptyIteratorError';
import { pipe, range, reduce } from '.';

describe('reduce', () => {
  it('should sum range with reduce', async function () {
    equal(
      reduce(range(10), (acc, n) => acc + n),
      45,
    );
  });

  it('should sum range via pipe', async function () {
    equal(
      pipe(
        range(5),
        reduce((acc, n) => acc + n),
      ),
      10,
    );
  });

  it('should concatenate range via pipe', async function () {
    equal(
      pipe(
        range(10),
        reduce((acc, s) => acc + s, ''),
      ),
      '0123456789',
    );
  });

  it('should throw on empty input without initial value', async function () {
    throws(() => reduce([] as number[], (acc, n) => acc + n), TypeError, REDUCE_EMPTY_ERROR);
  });

  it('should return initial value for empty input', async function () {
    equal(
      reduce([] as number[], (acc, n) => acc + n, 0),
      0,
    );
  });

  it('should return the only value without calling the reducer', async function () {
    let calls = 0;
    equal(
      reduce([5], (acc, n) => {
        calls++;
        return acc + n;
      }),
      5,
    );
    equal(calls, 0);
  });

  it('should call the reducer once for a single value with an initial value', async function () {
    equal(
      reduce([5], (acc, n) => acc + n, 10),
      15,
    );
  });

  it('should pass the accumulator result to the next reducer call', async function () {
    const calls: [number, number][] = [];
    equal(
      reduce([1, 2, 3], (acc, n) => {
        calls.push([acc, n]);
        return acc + n;
      }),
      [1, 2, 3].reduce((acc, n) => acc + n),
    );
    equal(calls, [
      [1, 2],
      [3, 3],
    ]);
  });

  it('should work curried without an initial value', async function () {
    equal(reduce((acc: number, n: number) => acc + n)([1, 2, 3]), 6);
  });

  it('should propagate errors from the reducer', async function () {
    throws(
      () =>
        reduce([1, 2, 3], (acc, n) => {
          if (n === 2) throw new Error('reduce boom');
          return acc + n;
        }),
      /reduce boom/,
    );
  });
});
