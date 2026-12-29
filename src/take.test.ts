import { describe, it } from 'bun:test';
import { equal, expectType } from './internal/test-utils';
import { count, pipe, range, take } from '.';

describe('take', () => {
  it('should take elements from arrays and iterators', async function () {
    const arr = range(10).toArray();
    equal(take(arr, 3), [0, 1, 2]);
    equal(take(arr, 3), [0, 1, 2]);
    const it = range(10);
    equal(take(it, 3), [0, 1, 2]);
    equal(take(it, 3), [3, 4, 5]);
    equal(take(it), [6]);
  });

  it('should take one element by default', async function () {
    equal(take([1, 2, 3]), [1]);
  });

  it('should yield nothing for zero or negative counts', async function () {
    equal(take([1, 2, 3], 0), []);
    equal(take([1, 2, 3], -1), []);
  });

  it('should yield nothing for empty input', async function () {
    equal(take([], 3), []);
  });

  it('should take from infinite input without exhausting it', async function () {
    equal(take(count(), 3), [0, 1, 2]);
  });

  it('should work curried in a pipe with a tuple type', async function () {
    equal(pipe(range(5), take(2), expectType<[number, number]>), [0, 1]);
  });
});
