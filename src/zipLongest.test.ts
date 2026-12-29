import { describe, it } from 'bun:test';
import { equal } from './internal/test-utils';
import { zipLongest } from '.';

describe('zipLongest', () => {
  it('should zip two arrays of equal length', async function () {
    equal(
      [...zipLongest([1, 2, 3], ['4', '5', '6'])],
      [
        [1, '4'],
        [2, '5'],
        [3, '6'],
      ],
    );
  });

  it('should pad shorter input with undefined', async function () {
    equal(
      [...zipLongest([1, 2, 3], ['4', '5'])],
      [
        [1, '4'],
        [2, '5'],
        [3, undefined],
      ],
    );
  });

  it('should pad multiple inputs of different lengths', async function () {
    equal(
      [...zipLongest([1], [2, 3], [4, 5, 6])],
      [
        [1, 2, 4],
        [undefined, 3, 5],
        [undefined, undefined, 6],
      ],
    );
  });

  it('should pad an empty input with undefined while keeping the others', async function () {
    equal(
      [...zipLongest([], [1, 2])],
      [
        [undefined, 1],
        [undefined, 2],
      ],
    );
  });

  it('should yield nothing when all inputs are empty', async function () {
    equal([...zipLongest([], [])], []);
    equal([...zipLongest()], []);
  });

  it('should stay done after the final tuple', async function () {
    const it = zipLongest([1], [2]);
    equal([...it], [[1, 2]]);
    equal([...it], []);
  });
});
