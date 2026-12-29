import { describe, it } from 'bun:test';
import { equal, throws } from './internal/test-utils';
import { chunks, pipe, range, take, toArray } from '.';

describe('chunks', () => {
  it('should split iterable into fixed-size chunks', async function () {
    equal([...chunks([1, 2, 3, 4, 5], 2)], [[1, 2], [3, 4], [5]]);
  });

  it('should pad final chunk with fill value via pipe', async function () {
    equal(pipe(range(1, 11), chunks(3, -1), toArray), [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
      [10, -1, -1],
    ]);
  });

  it('should throw when chunk size is zero', async function () {
    throws(() => [...chunks([1, 2, 3], 0)], RangeError);
  });

  it('should throw when chunk size is negative', async function () {
    throws(() => [...chunks([1, 2, 3], -1)], RangeError);
  });

  it('should yield nothing for empty input', async function () {
    equal([...chunks([], 3)], []);
    equal([...chunks([] as number[], 3, 0)], []);
  });

  it('should handle chunk sizes of one and exact multiples', async function () {
    equal([...chunks([1, 2, 3], 1)], [[1], [2], [3]]);
    equal(
      [...chunks([1, 2, 3, 4], 2)],
      [
        [1, 2],
        [3, 4],
      ],
    );
  });

  it('should not add a padded chunk when input divides evenly', async function () {
    equal(
      [...chunks([1, 2, 3, 4], 2, 0)],
      [
        [1, 2],
        [3, 4],
      ],
    );
  });

  it('should work lazily with infinite input', async function () {
    equal(take(chunks(range(Infinity), 2), 3), [
      [0, 1],
      [2, 3],
      [4, 5],
    ]);
  });
});
