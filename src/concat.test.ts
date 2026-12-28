import { describe, it } from 'bun:test';
import { equal, throws } from './internal/test-utils';
import { concat, range } from '.';

describe('concat', () => {
  it('should concatenate multiple iterables in order', async function () {
    equal([...concat([1, 2, 3], [], range(4, 7))], [1, 2, 3, 4, 5, 6]);
  });

  it('should yield nothing with no arguments or only empty inputs', async function () {
    equal([...concat()], []);
    equal([...concat([], [], [])], []);
  });

  it('should concatenate strings and iterators with other inputs', async function () {
    equal([...concat('ab', range(2), [3])], ['a', 'b', 0, 1, 3]);
  });

  it('should not consume its inputs until iterated', async function () {
    let pulls = 0;
    function* gen(): Generator<number> {
      pulls++;
      yield 1;
      pulls++;
      yield 2;
    }
    const it = concat(gen(), gen());
    equal(pulls, 0);
    equal(it.next(), { value: 1, done: false });
    equal(pulls, 1);
    equal([...it], [2, 1, 2]);
    equal(pulls, 4);
  });

  it('should propagate errors thrown by an input iterator', async function () {
    function* broken(): Generator<number> {
      yield 1;
      throw new Error('concat boom');
    }
    const it = concat([0], broken());
    equal(it.next(), { value: 0, done: false });
    equal(it.next(), { value: 1, done: false });
    throws(() => it.next(), /concat boom/);
  });

  // const a = toArray(concat([1, 2, 3, ''], [1, 2, 3]));
  //    ^?
});
