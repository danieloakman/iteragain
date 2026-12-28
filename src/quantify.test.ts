import { describe, it } from 'bun:test';
import { equal, throws } from './internal/test-utils';
import { pipe, quantify, range } from '.';

describe('quantify', () => {
  it('counts elements matching predicate in range', async function () {
    equal(
      quantify(range(10), n => n % 2 === 0),
      5,
    );
  });

  it('counts even numbers in sliced range via pipe', async function () {
    equal(
      pipe(
        range(5, 50),
        quantify(n => n % 2 === 0),
      ),
      22,
    );
  });

  it('should return zero for empty input', async function () {
    equal(
      quantify([] as number[], () => true),
      0,
    );
  });

  it('should return zero when nothing matches and count all when everything matches', async function () {
    equal(
      quantify([1, 2, 3], () => false),
      0,
    );
    equal(
      quantify([1, 2, 3], () => true),
      3,
    );
  });

  it('should work curried directly', async function () {
    equal(quantify((n: number) => n > 1)([1, 2, 3]), 2);
  });

  it('should propagate errors from the predicate', async function () {
    throws(
      () =>
        quantify([1, 2, 3], n => {
          if (n === 2) throw new Error('quantify boom');
          return true;
        }),
      /quantify boom/,
    );
  });
});
