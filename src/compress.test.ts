import { describe, it } from 'bun:test';
import { equal } from './internal/test-utils';
import { compress, count, pipe, repeat, take, toArray } from '.';

describe('compress', () => {
  it('should select elements by boolean mask', async function () {
    equal([...compress([1, 2, 3, 4, 5], [1, 1, 0, 0, 1])], [1, 2, 5]);
  });

  it('should stop when the selectors iterator ends first', async function () {
    equal([...compress([1, 2, 3, 4], [1, 0, 1])], [1, 3]);
  });

  it('should stop when the input iterator ends first', async function () {
    equal([...compress([1, 2], [1, 1, 1, 1])], [1, 2]);
  });

  it('should yield nothing for empty input or empty selectors', async function () {
    equal([...compress([], [1, 1])], []);
    equal([...compress([1, 2, 3], [])], []);
  });

  it('should treat any truthy or falsy selector value as a boolean', async function () {
    equal([...compress(['a', 'b', 'c', 'd'], [0, 'yes', '', null])], ['b']);
  });

  it('should work lazily with infinite input', async function () {
    equal(take(compress(count(), repeat(true)), 3), [0, 1, 2]);
  });

  it('should work curried in a pipe', async function () {
    equal(pipe([1, 2, 3], compress([0, 1, 1]), toArray), [2, 3]);
  });
});
