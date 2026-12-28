import { describe, it } from 'bun:test';
import { equal, assert } from './internal/test-utils';
import { repeat, take } from '.';

describe('repeat', () => {
  it('should repeat value indefinitely when taken', async function () {
    equal(take(repeat(1), 5), [1, 1, 1, 1, 1]);
  });

  it('should repeat value a fixed number of times', async function () {
    equal([...repeat(1, 5)], [1, 1, 1, 1, 1]);
  });

  it('should yield nothing for zero or negative counts', async function () {
    equal([...repeat('x', 0)], []);
    equal([...repeat('x', -2)], []);
  });

  it('should yield the same object reference each time', async function () {
    const obj = { a: 1 };
    const values = [...repeat(obj, 2)];
    assert(values.length === 2 && values[0] === obj && values[1] === obj);
  });

  it('should repeat undefined values', async function () {
    equal([...repeat(undefined, 2)], [undefined, undefined]);
  });
});
