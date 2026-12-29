import { describe, it } from 'bun:test';
import { equal, expectType, throws } from './internal/test-utils';
import { count, filterMap, pipe, range, take } from '.';

describe('filterMap', () => {
  it('maps and filters even numbers', async function () {
    equal([...filterMap(range(10), n => (n % 2 === 0 ? n : null))], [0, 2, 4, 6, 8]);
  });

  it('maps to strings and takes first three via pipe', async function () {
    equal(
      pipe(
        range(10),
        filterMap(n => (n > 4 ? n.toString() : undefined)),
        take(3),
      ),
      ['5', '6', '7'],
    );
    // const a = toArray(filterMap([1, 2, 3, null, ''], n => n));
    //    ^?
  });

  it('should yield nothing for empty input', async function () {
    equal([...filterMap([] as number[], n => n)], []);
  });

  it('should drop only null and undefined, keeping other falsy values', async function () {
    equal([...filterMap([0, 1, null, undefined, 2] as (number | null | undefined)[], v => v)], [0, 1, 2]);
    equal([...filterMap(['', 'a', null] as (string | null)[], v => v)], ['', 'a']);
    equal([...filterMap([false, true, undefined] as (boolean | undefined)[], v => v)], [false, true]);
  });

  it('should infer a non-nullable result type', async function () {
    const mapped = filterMap([1, 2, 3], n => (n % 2 === 0 ? n.toString() : null));
    expectType<IterableIterator<string>>(mapped);
    equal([...mapped], ['2']);
  });

  it('should not call the iteratee until values are consumed', async function () {
    let calls = 0;
    const it = filterMap(count(), n => {
      calls++;
      return n % 2 === 0 ? n : null;
    });
    equal(calls, 0);
    equal(take(it, 2), [0, 2]);
    equal(calls, 3);
  });

  it('should propagate errors from the iteratee', async function () {
    throws(
      () => [
        ...filterMap([1, 2, 3], n => {
          if (n === 2) throw new Error('filterMap boom');
          return n;
        }),
      ],
      /filterMap boom/,
    );
  });
});
