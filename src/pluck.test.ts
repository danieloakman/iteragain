import { describe, it } from 'bun:test';
import { equal, expectType } from './internal/test-utils';
import { map, pipe, pluck, range, take } from '.';

describe('pluck', () => {
  it('extracts property values from objects', async function () {
    equal([...pluck([{ a: 1 }, { a: 2 }, { a: 3 }], 'a')], [1, 2, 3]);
  });

  it('returns empty array for missing property key', async function () {
    equal(
      // @ts-expect-error
      [...pluck([{ a: 1 }, { a: 2 }, { a: 3 }], 'b')],
      [],
    );
  });

  it('plucks n from mapped objects via pipe with type check', async function () {
    equal(
      pipe(
        range(5),
        map(n => ({ n, rand: Math.random() })),
        pluck('n'),
        take(3),
        v => {
          expectType<number[]>(v);
          return v;
        },
      ),
      [0, 1, 2],
    );
  });

  it('should keep falsy property values and skip nullish ones', async function () {
    const values: { a: number | null | undefined }[] = [{ a: 0 }, { a: 1 }, { a: null }, { a: undefined }];
    equal([...pluck(values, 'a')], [0, 1]);
    const strings: { a: string | null }[] = [{ a: '' }, { a: null }, { a: 'x' }];
    equal([...pluck(strings, 'a')], ['', 'x']);
    const booleans: { a: boolean | undefined }[] = [{ a: false }, { a: undefined }, { a: true }];
    equal([...pluck(booleans, 'a')], [false, true]);
  });

  it('should yield nothing for empty input', async function () {
    equal([...pluck([] as { a: number }[], 'a')], []);
  });

  it('should work curried with a string key', async function () {
    equal([...pluck<{ a: number }>('a')([{ a: 1 }, { a: 2 }])], [1, 2]);
  });
});
