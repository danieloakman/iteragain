import { describe, it } from 'bun:test';
import { equal } from './internal/test-utils';
import { range, zip } from '.';

describe('zip', () => {
  it('should zip two arrays of equal length', async function () {
    equal(
      [...zip([1, 2, 3], ['4', '5', '6'])],
      [
        [1, '4'],
        [2, '5'],
        [3, '6'],
      ],
    );
  });

  it('should zip until shortest input is exhausted', async function () {
    equal(
      [...zip([1, 2, 3], ['4', '5'])],
      [
        [1, '4'],
        [2, '5'],
      ],
    );
  });

  it('should zip three inputs of different types', async function () {
    equal(
      [...zip([1, 2], 'ab', range(2))],
      [
        [1, 'a', 0],
        [2, 'b', 1],
      ],
    );
  });

  it('should yield nothing when any input is empty', async function () {
    equal([...zip([1, 2], [])], []);
    equal([...zip([], [1, 2])], []);
  });

  it('should not consume values from longer inputs after the shorter one ends', async function () {
    const first = [1][Symbol.iterator]();
    const second = [2, 3, 4][Symbol.iterator]();
    equal([...zip(first, second)], [[1, 2]]);
    equal([...second], [3, 4]);
  });

  it('should not start iterating until consumed', async function () {
    let pulls = 0;
    function* gen(): Generator<number> {
      pulls++;
      yield 1;
    }
    const it = zip(gen(), [10]);
    equal(pulls, 0);
    equal([...it], [[1, 10]]);
    equal(pulls, 1);
  });
});
