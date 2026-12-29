import { describe, it } from 'bun:test';
import { equal, assert } from './internal/test-utils';
import { isIterable, isIterator, range, toIterableIterator } from '.';

describe('toIterableIterator', () => {
  it('should add Symbol.iterator to an iterator', async function () {
    function* gen(): Generator<number> {
      yield 1;
      yield 2;
    }
    const it = toIterableIterator(gen());
    assert(it[Symbol.iterator]() === it);
    assert(isIterable(it) && isIterator(it));
    equal([...it], [1, 2]);
    equal([...it], []);
  });

  it('should convert an iterable into an iterable iterator', async function () {
    const it = toIterableIterator([1, 2, 3]);
    assert(isIterator(it));
    equal([...it], [1, 2, 3]);
    equal([...it], []);
  });

  it('should preserve range iterator values', async function () {
    const it = toIterableIterator(range(3));
    assert(it[Symbol.iterator]() === it);
    equal([...it], [0, 1, 2]);
  });
});
