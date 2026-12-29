import { describe, it } from 'bun:test';
import { equal } from './internal/test-utils';
import { count, take } from '.';

describe('count', () => {
  it('should count from zero', async function () {
    equal(take(count(), 10), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it('should support a custom start and positive step', async function () {
    equal(take(count(5, 2), 4), [5, 7, 9, 11]);
  });

  it('should support a fractional positive step', async function () {
    equal(take(count(0, 0.5), 3), [0, 0.5, 1]);
  });

  it('should count from a single start argument', async function () {
    equal(take(count(3), 3), [3, 4, 5]);
  });

  it('should expose iterator next results', async function () {
    const it = count(3, 2);
    equal(it.next(), { value: 3, done: false });
    equal(it.next(), { value: 5, done: false });
  });
});
