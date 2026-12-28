import { describe, it } from 'bun:test';
import { assert } from './internal/test-utils';
import { isIterator } from '.';

describe('isIterator', () => {
  it('returns true for generator iterators', async function () {
    assert(
      isIterator(
        (function* () {
          yield 1;
        })(),
      ),
    );
  });

  it('returns true for objects with next method', async function () {
    assert(isIterator({ next() {} }));
  });

  it('returns false for null', async function () {
    assert(!isIterator(null));
  });

  it('returns false for arrays, strings, and undefined', async function () {
    assert(!isIterator([1, 2, 3]));
    assert(!isIterator('abc'));
    assert(!isIterator(undefined));
  });

  it('returns false for objects without a next function', async function () {
    assert(!isIterator({}));
    assert(!isIterator({ next: 1 }));
    assert(!isIterator({ next: 'not a function' }));
  });

  it('returns true for built-in and custom iterators', async function () {
    assert(isIterator([1, 2][Symbol.iterator]()));
    assert(isIterator({ next: () => ({ done: true, value: undefined }) }));
  });
});
