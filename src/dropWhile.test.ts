import { describe, it } from 'bun:test';
import { equal, throws } from './internal/test-utils';
import { count, dropWhile, pipe, range, take } from '.';

describe('dropWhile', () => {
  it('drops elements while predicate is true', async function () {
    equal([...dropWhile(range(10), n => n < 5)], [5, 6, 7, 8, 9]);
  });

  it('drops first ten count elements then takes five via pipe', async function () {
    equal(
      pipe(
        count(),
        dropWhile(n => n < 10),
        take(5),
      ),
      [10, 11, 12, 13, 14],
    );
    // const a = toArray(dropWhile(range(10), n => n < 10));
    //    ^?
  });

  it('should yield nothing for empty input', async function () {
    equal([...dropWhile([] as number[], n => n > 0)], []);
  });

  it('should stop calling the predicate after the first false value', async function () {
    const calls: number[] = [];
    equal([...dropWhile([1, 2, 3, 1], n => (calls.push(n), n < 3))], [3, 1]);
    equal(calls, [1, 2, 3]);
  });

  it('should drop all values when the predicate is always true', async function () {
    const calls: number[] = [];
    equal([...dropWhile([1, 2, 3], n => (calls.push(n), n > 0))], []);
    equal(calls, [1, 2, 3]);
  });

  it('should keep all values and call the predicate once when the first value fails', async function () {
    const calls: number[] = [];
    equal([...dropWhile([1, 2, 3], n => (calls.push(n), n < 0))], [1, 2, 3]);
    equal(calls, [1]);
  });

  it('should propagate errors from the predicate', async function () {
    throws(
      () => [
        ...dropWhile([1, 2, 3], n => {
          if (n === 2) throw new Error('dropWhile boom');
          return true;
        }),
      ],
      /dropWhile boom/,
    );
  });
});
