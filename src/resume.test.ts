import { describe, it } from 'bun:test';
import { equal, expectType } from './internal/test-utils';
import { map, pipe, range, resume } from '.';

describe('resume', () => {
  it('should restart from a given index after exhaustion', async function () {
    const it = resume(range(2), 1);
    equal([...it, ...it, ...it], [0, 1, 0, 1]);
  });

  it('should restart from the beginning by default', async function () {
    const it = resume(range(2));
    equal([...it], [0, 1]);
  });

  it('should work with mapped values in a pipe', async function () {
    const it2 = pipe(
      [5, 8, 13],
      map(n => n.toString()),
      resume(1),
      v => {
        expectType<IterableIterator<string>>(v);
        return v;
      },
    );
    equal([...it2, ...it2, ...it2], ['5', '8', '13', '5', '8', '13']);
  });

  it('should yield only one pass when times is zero', async function () {
    const it = resume([0, 1], 0);
    equal([...it], [0, 1]);
    equal([...it], []);
  });

  it('should yield one pass plus the requested number of extra passes', async function () {
    const it = resume([0, 1], 2);
    equal([...it], [0, 1]);
    equal([...it], [0, 1]);
    equal([...it], [0, 1]);
    equal([...it], []);
  });

  it('should replay all values after partial consumption', async function () {
    const it = resume([0, 1, 2], 1);
    equal(it.next(), { value: 0, done: false });
    equal([...it], [1, 2]);
    equal([...it], [0, 1, 2]);
    equal([...it], []);
  });

  it('should yield nothing for empty input', async function () {
    equal([...resume([], 2)], []);
  });
});
