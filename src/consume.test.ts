import { describe, it } from 'bun:test';
import { equal } from './internal/test-utils';
import { consume, iter, pipe, range, tap } from '.';

describe('consume', () => {
  it('should exhaust an iterator and run side effects', async function () {
    const arr: number[] = [];
    equal(consume(tap(range(3), n => arr.push(n))), undefined);
    equal(arr, [0, 1, 2]);
    equal(
      pipe(
        range(5, 10),
        tap(n => arr.push(n)),
        consume,
      ),
      undefined,
    );
    equal(arr, [0, 1, 2, 5, 6, 7, 8, 9]);
    equal(
      pipe(
        range(5, 10),
        tap(n => arr.push(n)),
        consume(1),
      ),
      undefined,
    );
    equal(arr, [0, 1, 2, 5, 6, 7, 8, 9, 5]);
  });

  it('should do nothing for empty input', async function () {
    let calls = 0;
    equal(
      consume(
        tap([], () => {
          calls++;
        }),
      ),
      undefined,
    );
    equal(calls, 0);
  });

  it('should consume only the requested number of values', async function () {
    const it = iter(range(5));
    equal(consume(it, 2), undefined);
    equal(it.toArray(), [2, 3, 4]);
  });

  it('should consume nothing when n is zero', async function () {
    const it = iter([1, 2, 3]);
    equal(consume(it, 0), undefined);
    equal(it.toArray(), [1, 2, 3]);
  });
});
