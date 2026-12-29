import { describe, it } from 'bun:test';
import { equal, expectType } from './internal/test-utils';
import { iter, map, range, toArray } from '.';

describe('toArray', () => {
  it('should collect iterable values into an array', async function () {
    equal(toArray([1, 2, 3]), [1, 2, 3]);
    equal(toArray(new Set([1, 2, 2])), [1, 2]);
  });

  it('should collect strings as characters', async function () {
    equal(toArray('abc'), ['a', 'b', 'c']);
  });

  it('should return an empty array for empty input', async function () {
    equal(toArray([]), []);
    equal(toArray(range(0)), []);
  });

  it('should consume iterators and return empty on a second pass', async function () {
    const it = iter([1, 2]);
    equal(toArray(it), [1, 2]);
    equal(toArray(it), []);
  });

  it('should infer the source element type', async function () {
    const result = toArray(map(range(3), n => n.toString()));
    expectType<string[]>(result);
    equal(result, ['0', '1', '2']);
  });
});
