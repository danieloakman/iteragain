import { describe, it } from 'bun:test';
import { equal } from './internal/test-utils';
import { count, pipe, range, slice, toArray } from '.';

describe('slice', () => {
  it('slices array with start and end indices', async function () {
    equal([...slice([1, 2, 3, 4, 5], 1, 3)], [2, 3]);
  });

  it('slices array from start index to end', async function () {
    equal([...slice([1, 2, 3, 4, 5], 1)], [2, 3, 4, 5]);
  });

  it('slices range via pipe', async function () {
    equal(pipe(range(10), slice(1, 5), toArray), [1, 2, 3, 4]);
  });

  it('should yield nothing for empty input', async function () {
    equal([...slice([], 0, 2)], []);
  });

  it('should yield nothing when start is past the end', async function () {
    equal([...slice([1, 2, 3], 5)], []);
    equal([...slice([1, 2, 3], 3, 5)], []);
  });

  it('should yield nothing when end is before start', async function () {
    equal([...slice([1, 2, 3, 4], 3, 1)], []);
  });

  it('should slice infinite input', async function () {
    equal([...slice(count(), 2, 5)], [2, 3, 4]);
  });

  it('should work curried in a pipe without an end index', async function () {
    equal(pipe(range(5), slice(2), toArray), [2, 3, 4]);
  });
});
