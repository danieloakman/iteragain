import { describe, it } from 'bun:test';
import { equal } from './internal/test-utils';
import { repeat, roundrobin, take } from '.';

describe('roundrobin', () => {
  it('should interleave equal-length iterables', async function () {
    equal([...roundrobin([1, 2, 3], [4, 5, 6])], [1, 4, 2, 5, 3, 6]);
  });

  it('should interleave iterables of different lengths', async function () {
    equal([...roundrobin('ABC', 'D', 'EF')], ['A', 'D', 'E', 'B', 'F', 'C']);
  });

  it('should yield nothing with no inputs', async function () {
    equal([...roundrobin()], []);
  });

  it('should pass through a single iterable', async function () {
    equal([...roundrobin([1, 2, 3])], [1, 2, 3]);
  });

  it('should skip empty iterables in the middle', async function () {
    equal([...roundrobin([1], [], [2, 3])], [1, 2, 3]);
  });

  it('should work with infinite iterables when taken', async function () {
    equal(take(roundrobin(repeat('a'), repeat('b')), 4), ['a', 'b', 'a', 'b']);
  });
});
