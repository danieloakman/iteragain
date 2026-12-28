import { describe, it } from 'bun:test';
import { equal, assert, throws } from './internal/test-utils';
import { isIterator, toArray, toIterator } from '.';

describe('toIterator', () => {
  it('should wrap an iterable in an iterator', async function () {
    const it1 = toIterator([1, 2, 3]);
    assert(isIterator(it1));
  });

  it('should throw for null and undefined', async function () {
    // @ts-expect-error
    throws(() => toIterator(null));
    // @ts-expect-error
    throws(() => toIterator(undefined));
  });

  it('should wrap a generator function with a limit', async function () {
    equal(
      toArray(
        toIterator(
          (
            (i = 0) =>
            () =>
              i++
          )(),
          3,
        ),
      ),
      [0, 1, 2],
    );
  });

  it('should wrap a generator function that doubles values', async function () {
    equal(
      toArray(
        toIterator(
          (
            (n = 1) =>
            () =>
              (n = n * 2)
          )(),
          1024,
        ),
      ),
      [2, 4, 8, 16, 32, 64, 128, 256, 512],
    );
  });

  it('should return an existing iterator unchanged', async function () {
    function* gen(): Generator<number> {
      yield 1;
    }
    const generator = gen();
    assert(toIterator(generator) === generator);
    const arrayIterator = [1, 2][Symbol.iterator]();
    assert(toIterator(arrayIterator) === arrayIterator);
  });

  it('should wrap custom iterables', async function () {
    const custom = {
      *[Symbol.iterator](): Generator<number> {
        yield 1;
        yield 2;
      },
    };
    equal(toArray(toIterator(custom)), [1, 2]);
  });

  it('should wrap plain objects and traverse their entries', async function () {
    const obj = { a: 1, b: { c: 2 } };
    equal(
      [...toIterator(obj)].map(([key]) => key),
      ['a', 'c', 'b'],
    );
  });

  it('should throw a TypeError for unsupported primitive inputs', async function () {
    // @ts-expect-error
    throws(() => toIterator(42), /Cannot convert number to an iterator/);
    // @ts-expect-error
    throws(() => toIterator(true), /Cannot convert boolean to an iterator/);
  });
});
