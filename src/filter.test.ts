import { describe, it } from 'bun:test';
import { equal, throws } from './internal/test-utils';
import { count, filter, pipe, range, take, toArray } from '.';

describe('filter', () => {
  it('should filter even numbers from range', async function () {
    equal([...filter(range(10), n => n % 2 === 0)], [0, 2, 4, 6, 8]);
  });

  it('should narrow union types with type guards', async function () {
    type A = { a: number };
    type B = { b: number };
    const isA = (v: any): v is A => typeof v.a === 'number';
    const arr: (A | B)[] = [{ a: 1 }, { b: 2 }, { a: 3 }, { b: 4 }];
    equal(
      [...filter(arr, isA)].map(v => v.a),
      [1, 3],
    );
    equal(
      [...filter(arr, (v): v is B => 'b' in v && typeof v.b === 'number')].map(v => v.b),
      [2, 4],
    );
    equal(
      arr.filter(isA).map(v => v.a),
      [1, 3],
    );
  });

  it('should combine filter with pipe and toArray', async function () {
    equal(
      pipe(
        range(10),
        filter(n => n > 5 && n % 2 === 0),
        toArray,
      ),
      [6, 8],
    );
  });

  it('should yield nothing for empty input', async function () {
    equal([...filter([] as number[], () => true)], []);
  });

  it('should not call the predicate until values are consumed', async function () {
    let calls = 0;
    const it = filter(count(), n => {
      calls++;
      return n % 2 === 0;
    });
    equal(calls, 0);
    equal(take(it, 2), [0, 2]);
    equal(calls, 3);
  });

  it('should keep falsy values when the predicate accepts them', async function () {
    equal([...filter([0, '', false] as unknown[], () => true)], [0, '', false]);
    equal([...filter([0, '', false] as unknown[], Boolean)], []);
  });

  it('should propagate errors from the predicate', async function () {
    throws(
      () => [
        ...filter([1, 2, 3], n => {
          if (n === 2) throw new Error('filter boom');
          return true;
        }),
      ],
      /filter boom/,
    );
  });

  // const a = toArray(filter([1, 2, 3, ''], n => typeof n === 'number'));
  // //    ^?
  // const b = toArray(map(filter([1, 2, 3], n => n === 1), n => n.toString()));
  // //    ^?
});
