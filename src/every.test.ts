import { describe, it } from 'bun:test';
import { equal, assert, throws } from './internal/test-utils';
import { every, pipe, range } from '.';

describe('every', () => {
  it('should return true when all elements satisfy predicate', async function () {
    equal(
      every(range(10), n => n < 10),
      true,
    );
  });

  it('should return false when any element fails predicate', async function () {
    equal(
      every(range(10), n => n < 5),
      false,
    );
  });

  it('should work with pipe on stepped range', async function () {
    assert(
      pipe(
        range(50, 100, 2),
        every(n => n % 2 === 0),
      ),
    );
  });

  it('should return true for empty input', async function () {
    equal(
      every([] as number[], () => false),
      true,
    );
  });

  it('should stop calling the predicate after the first false result', async function () {
    const calls: number[] = [];
    equal(
      every([2, 3, 4, 6], n => (calls.push(n), n % 2 === 0)),
      false,
    );
    equal(calls, [2, 3]);
  });

  it('should propagate errors from the predicate', async function () {
    throws(
      () =>
        every([1, 2, 3], n => {
          if (n === 2) throw new Error('every boom');
          return true;
        }),
      /every boom/,
    );
  });
});
