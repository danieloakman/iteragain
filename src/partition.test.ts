import { describe, it } from 'bun:test';
import { equal, throws } from './internal/test-utils';
import { partition, pipe, range } from '.';

describe('partition', () => {
  it('splits array into odd and even partitions', async function () {
    equal(
      partition([1, 2, 3, 4, 5], n => n % 2 === 0),
      [
        [1, 3, 5],
        [2, 4],
      ],
    );
  });

  it('partitions range via pipe', async function () {
    equal(
      pipe(
        range(15, 20),
        partition(n => n % 2),
      ),
      [
        [16, 18],
        [15, 17, 19],
      ],
    );
  });

  it('should return two empty arrays for empty input', async function () {
    equal(
      partition([] as number[], () => true),
      [[], []],
    );
  });

  it('should put all values in one partition when the predicate is constant', async function () {
    equal(
      partition([1, 2, 3], () => true),
      [[], [1, 2, 3]],
    );
    equal(
      partition([1, 2, 3], () => false),
      [[1, 2, 3], []],
    );
  });

  it('should work curried directly', async function () {
    equal(partition((n: number) => n > 1)([1, 2, 3]), [[1], [2, 3]]);
  });

  it('should propagate errors from the predicate', async function () {
    throws(
      () =>
        partition([1, 2, 3], n => {
          if (n === 2) throw new Error('partition boom');
          return true;
        }),
      /partition boom/,
    );
  });
});
