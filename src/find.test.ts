import { describe, it } from 'bun:test';
import { equal, expectType, assert, throws } from './internal/test-utils';
import { count, find, iter, map, pipe, range } from '.';

describe('find', () => {
  it('finds matching element in range', async function () {
    equal(
      find(range(10), n => n === 5),
      5,
    );
  });

  it('returns undefined when no match', async function () {
    equal(
      find(range(10), n => n === 10),
      undefined,
    );
  });

  it('pipe find returns random number greater than threshold', async function () {
    const gt = 0.99;
    pipe(
      count(),
      map(() => Math.random()),
      find(n => n > gt),
      n => typeof n === 'number' && n > gt,
      assert,
    );
    // function isStr(v: any): v is string {
    //   return typeof v === 'string';
    // }
    // const a = find([1, 2, 3, ''], isStr);
    // //    ^?
  });

  it('should return undefined for empty input', async function () {
    equal(
      find([] as number[], () => true),
      undefined,
    );
  });

  it('should stop at the first match and leave remaining values unconsumed', async function () {
    const it = iter([1, 2, 3, 4]);
    equal(
      find(it, n => n === 2),
      2,
    );
    equal(it.toArray(), [3, 4]);
  });

  it('should narrow the result type with a type guard', async function () {
    const found = find([1, 'a', 2] as (number | string)[], (v): v is string => typeof v === 'string');
    expectType<string | undefined>(found);
    equal(found, 'a');
  });

  it('should propagate errors from the predicate', async function () {
    throws(
      () =>
        find([1, 2], n => {
          if (n === 2) throw new Error('find boom');
          return false;
        }),
      /find boom/,
    );
  });
});
