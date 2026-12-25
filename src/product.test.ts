import { describe, it } from 'bun:test';
import { equal } from './internal/test-utils';
import { pipe, product, range, toArray } from '.';

describe('product', () => {
  it('should compute the cartesian product with repeat 2', async function () {
    equal(
      [...product([range(2)], 2)],
      [
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 1],
      ],
    );
  });

  it('should compute the cartesian product of iterables', async function () {
    equal(
      [...product(['ABCD', 'xy'])],
      [
        ['A', 'x'],
        ['A', 'y'],
        ['B', 'x'],
        ['B', 'y'],
        ['C', 'x'],
        ['C', 'y'],
        ['D', 'x'],
        ['D', 'y'],
      ],
    );
  });

  it('should compute the cartesian product with repeat 3', async function () {
    equal(
      [...product([range(2)], 3)],
      [
        [0, 0, 0],
        [0, 0, 1],
        [0, 1, 0],
        [0, 1, 1],
        [1, 0, 0],
        [1, 0, 1],
        [1, 1, 0],
        [1, 1, 1],
      ],
    );
  });

  it('should support curried invocation', async function () {
    const pairs = product(2);
    const expected = [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ];
    equal([...pairs([range(2)])], expected);
    equal([...pairs([range(2)])], expected);
    equal([...product()(['ABCD', 'xy'])], [...product(['ABCD', 'xy'])]);
  });

  it('should work with pipe when curried', async function () {
    equal(
      pipe([range(2)], product(2), toArray),
      [
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 1],
      ],
    );
  });

  it('should accept iterator input when curried', async function () {
    const iterators = [range(2)[Symbol.iterator](), [1, 2][Symbol.iterator]()];
    equal(
      [...product()(iterators)],
      [
        [0, 1],
        [0, 2],
        [1, 1],
        [1, 2],
      ],
    );
  });
});
