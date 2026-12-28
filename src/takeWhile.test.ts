import { describe, it } from 'bun:test';
import { equal, throws } from './internal/test-utils';
import { count, iter, pipe, range, takeWhile, toArray } from '.';

describe('takeWhile', () => {
  it('should take elements while the predicate is true', async function () {
    equal([...takeWhile([1, 2, 3, 4, 5], n => n < 3)], [1, 2]);
  });

  it('should work with ranges in a pipe', async function () {
    equal(
      pipe(
        range(-10, 10),
        takeWhile(n => n < 0),
        toArray,
      ),
      pipe(range(-10, 0), toArray),
    );
  });

  it('should yield nothing for empty input', async function () {
    equal([...takeWhile([] as number[], n => n > 0)], []);
  });

  it('should yield nothing when the first value fails the predicate', async function () {
    const calls: number[] = [];
    equal([...takeWhile([3, 1, 2], n => (calls.push(n), n < 3))], []);
    equal(calls, [3]);
  });

  it('should only call the predicate until the first failure', async function () {
    const calls: number[] = [];
    equal([...takeWhile([1, 2, 3, 4, 5], n => (calls.push(n), n < 3))], [1, 2]);
    equal(calls, [1, 2, 3]);
  });

  it('should stop at the first failing value and leave later values unconsumed', async function () {
    const it = iter([1, 2, 3, 4]);
    equal([...takeWhile(it, n => n < 3)], [1, 2]);
    equal(it.toArray(), [4]);
  });

  it('should work with infinite input', async function () {
    equal([...takeWhile(count(), n => n < 5)], [0, 1, 2, 3, 4]);
  });

  it('should propagate errors from the predicate', async function () {
    throws(
      () => [
        ...takeWhile([1, 2, 3], n => {
          if (n === 2) throw new Error('takeWhile boom');
          return true;
        }),
      ],
      /takeWhile boom/,
    );
  });
});
