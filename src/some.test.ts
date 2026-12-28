import { describe, it } from 'bun:test';
import { equal, throws } from './internal/test-utils';
import { some } from '.';

describe('some', () => {
  it('should return true when predicate matches an element', async function () {
    equal(
      some([1, 2, 3], n => n > 2),
      true,
    );
  });

  it('should return false when predicate matches no elements', async function () {
    equal(
      some([1, 2, 3], n => n > 4),
      false,
    );
  });

  it('should return false for empty input', async function () {
    equal(
      some([] as number[], () => true),
      false,
    );
  });

  it('should stop calling the predicate after the first true result', async function () {
    const calls: number[] = [];
    equal(
      some([1, 2, 3, 4], n => (calls.push(n), n === 2)),
      true,
    );
    equal(calls, [1, 2]);
  });

  it('should propagate errors from the predicate', async function () {
    throws(
      () =>
        some([1, 2, 3], n => {
          if (n === 1) throw new Error('some boom');
          return false;
        }),
      /some boom/,
    );
  });
});
