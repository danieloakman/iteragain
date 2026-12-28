import { describe, it } from 'bun:test';
import { equal, expectType, throws } from './internal/test-utils';
import { count, flatMap, pipe, repeat, take, toArray } from '.';

describe('flatMap', () => {
  it('matches native flatMap behavior on nested arrays', async function () {
    const a = [1, 2, [3]].flatMap(n => n);
    equal([...flatMap([1, 2, [3]], n => n)], a);
  });

  it('adds dots either side of each number', async function () {
    function dotsEitherSide(n: number[]) {
      return flatMap(n, n => [n - 0.1, n, n + 0.1]);
    }
    equal(expectType<number[]>([...dotsEitherSide([1, 2, 3])]), [0.9, 1, 1.1, 1.9, 2, 2.1, 2.9, 3, 3.1]);
  });

  it('repeats each number n times', async function () {
    function repeatNums(n: number[]) {
      return flatMap(n, n => repeat(n, n));
    }
    equal([...repeatNums([1, 2, 3])], [1, 2, 2, 3, 3, 3]);
  });

  it('flattens characters from multiple strings', async function () {
    function chars(...strings: string[]) {
      return flatMap(strings, str => [...str]);
    }
    equal(expectType<string[]>([...chars('abc', 'def')]), ['a', 'b', 'c', 'd', 'e', 'f']);
  });

  it('spreads string elements from single-element array', async function () {
    equal([...flatMap(['123'], str => str)], ['123']);
  });

  it('maps string to char and charCode pairs via pipe', async function () {
    equal(
      pipe(
        'abcde',
        flatMap(str => [str, str.charCodeAt(0)]),
        toArray,
        expectType<(string | number)[]>,
      ),
      ['a', 97, 'b', 98, 'c', 99, 'd', 100, 'e', 101],
    );
  });

  it('infers mixed number string buffer iterator type', async function () {
    expectType<IterableIterator<number | string | Buffer>>(flatMap([1, 2, 3], n => [n, n.toString(), Buffer.from('')]));
  });

  it('should yield nothing for empty input or empty mapped arrays', async function () {
    equal([...flatMap([] as number[], n => [n])], []);
    equal([...flatMap([1, 2, 3], () => [] as number[])], []);
  });

  it('should keep non-iterable falsy results as single values', async function () {
    equal([...flatMap([1, 2, 3], n => n - 1)], [0, 1, 2]);
    equal([...flatMap([1, 2], () => '')], ['', '']);
    equal([...flatMap([1, 2], () => false)], [false, false]);
  });

  it('should flatten only one level', async function () {
    equal(
      [...flatMap([1, 2], () => [[1, 2]])],
      [
        [1, 2],
        [1, 2],
      ],
    );
  });

  it('should not call the iteratee until values are consumed', async function () {
    let calls = 0;
    const it = flatMap(count(), n => {
      calls++;
      return [n, n];
    });
    equal(calls, 0);
    equal(take(it, 3), [0, 0, 1]);
    equal(calls, 2);
  });

  it('should propagate errors from the iteratee', async function () {
    throws(
      () => [
        ...flatMap([1, 2, 3], n => {
          if (n === 2) throw new Error('flatMap boom');
          return [n];
        }),
      ],
      /flatMap boom/,
    );
  });
});
