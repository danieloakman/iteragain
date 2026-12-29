import { describe, it } from 'bun:test';
import { equal, expectType, throws } from './internal/test-utils';
import { count, map, pipe, range, take, toArray } from '.';

describe('map', () => {
  it('should map range values to squares', async function () {
    const result = [...map(range(10), n => n * n)];
    equal(result, [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]);
    equal(result, [
      ...pipe(
        range(10),
        map(v => v * v),
        expectType<IterableIterator<number>>,
      ),
    ]);
  });

  it('should infer correct types for map', async function () {
    expectType<(number | string)[][]>(toArray(map([1, 3], n => [n, n.toString()])));
    expectType<(readonly [number, string])[]>(toArray(map([1, 3], n => [n, n.toString()] as const)));
  });

  it('should yield nothing for empty input', async function () {
    equal([...map([] as number[], n => n * 2)], []);
  });

  it('should not call the iteratee until values are consumed', async function () {
    let calls = 0;
    const it = map(count(), n => {
      calls++;
      return n * 2;
    });
    equal(calls, 0);
    equal(take(it, 2), [0, 2]);
    equal(calls, 2);
  });

  it('should propagate errors from the iteratee', async function () {
    throws(
      () => [
        ...map([1, 2, 3], n => {
          if (n === 2) throw new Error('map boom');
          return n * 2;
        }),
      ],
      /map boom/,
    );
  });
});
