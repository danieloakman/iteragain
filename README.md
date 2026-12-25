# [iteragain](https://github.com/danieloakman/iteragain)

[![Tests & Checks](https://github.com/danieloakman/iteragain/actions/workflows/tests.yml/badge.svg)](https://github.com/danieloakman/iteragain/actions/workflows/tests.yml)
[![Release & Publish](https://github.com/danieloakman/iteragain/actions/workflows/release.yml/badge.svg?branch=main)](https://github.com/danieloakman/iteragain/actions/workflows/release.yml)
![npm](https://img.shields.io/npm/v/iteragain)
![tree-shakeable](https://img.shields.io/badge/tree--shakeable-yes-green)
![minified-size](https://img.shields.io/bundlephobia/min/iteragain)

Pure JavaScript Iterable, Iterator, and generator utilities, available on [npm.js](https://www.npmjs.com/package/iteragain).

- Zero dependencies and ships with TypeScript types.
- Lazy evaluation: values are only computed as they are consumed, which saves memory and skips unnecessary work.
- Tree-shakeable, so you can import only the functions you use.
- Two ways to use it: standalone functions like [map](https://danieloakman.github.io/iteragain/functions/map.map.html), [filter](https://danieloakman.github.io/iteragain/functions/filter.filter.html), and `reduce`, or method chaining by calling [iter](https://danieloakman.github.io/iteragain/functions/iter.iter.html), which returns an instance of the [ExtendedIterator](https://danieloakman.github.io/iteragain/classes/internal_ExtendedIterator.ExtendedIterator.html) class.

JavaScript Iterables and Iterators have almost no built-in helper methods. iteragain adds them, while still working with the existing `next()` method and `for...of` loops, so iterators are as easy to use as arrays.

## Documentation

You can see the full list of modules and the documentation on everything [here](https://danieloakman.github.io/iteragain).

## Changelog

View the full list of changes [here](./CHANGELOG.md).

## Code examples

### A performance benefit over using Array's higher-order methods

```js
// This is an example of using Array higher-order methods.
// And this particular one will iterate over `someArray` 3 times.
const result1 = someArray.map(iteratee).filter(predicate).reduce(reducer);

// This example of using `iter` returns the same result, but it will only iterate over `someArray` once.
const result2 = iter(someArray).map(iteratee).filter(predicate).reduce(reducer).toArray();

equal(result1, result2); // Asserts that the results are the same.
```

### Basic use of `iter` and some standalone functions

```js
// Import from the root index
import { iter } from 'iteragain';
// Or from the file itself (tree shakeable):
import iter from 'iteragain/iter';
let nums = iter([1, 2, 3, 4, 5])
  .map(n => n * n)
  .filter(n => n % 2 === 0)
  .toArray();
// [4, 16]
// Or use the standalone functions instead of `iter`:
import { map, filter, toArray } from 'iteragain';
nums = toArray(
  filter(
    map([1, 2, 3, 4, 5], n => n * n),
    n => n % 2 === 0,
  ),
); // [4, 16]
```

### Currying

Most standalone functions support currying. Call a function with its arguments but without the iterator to get back a function that takes the iterator last. For example, `map(iterator, iteratee)` maps immediately, while `map(iteratee)` returns a function that takes the iterator. This makes functions easy to reuse and to pass to `pipe`.

```js
import { filter, map, pipe, range, toArray } from 'iteragain';

// Curried functions take their arguments first and return a function that takes the iterator last.
const evens = filter(n => n % 2 === 0);

toArray(evens([1, 2, 3, 4])); // [2, 4]
toArray(evens(range(10))); // [0, 2, 4, 6, 8]

// Pass curried functions to `pipe`, with the initial value first.
const squaresOfEvens = pipe(
  [1, 2, 3, 4],
  map(n => n * n),
  evens,
  toArray,
); // [4, 16]
```

### Using the `range` standalone function

```js
import range from 'iteragain/range';
range(10).toArray(); // [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
range(10, 0).toArray(); // [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]
range(0, -10).toArray(); // [0, -1, -2, -3, -4, -5, -6, -7, -8, -9]
range(0, 10, 2).toArray(); // [0, 2, 4, 6, 8]
let r = range(3);
const nums = [...r, ...r]; // [0, 1, 2, 0, 1, 2], can be reused after a full iteration.
r = range(0, 10, 2);
// The following methods do not iterate/access the internal iterator:
r.length; // 10, (a readonly property)
r.includes(4); // true
r.nth(-1); // 8 (the last element)
r.nth(1); // 2 (the second element)
r.nth(10); // undefined (the 10th element doesn't exist)
r.index(4); // 2 (the index of the value 4)
```

### Iterating through any object's properties recursively

```js
import iter from 'iteragain/iter';
const obj = { a: 1, b: { c: 2, d: { e: 3 }, f: 4 } };
const keys = iter(obj)
  .map(([key, _value, _parent]) => key)
  .toArray();
// ['a', 'c', 'e', 'd', 'b', 'f'] Post-order depth first search traversal of `obj`.
```

### Supports passing functions as input and using an optional sentinel value to stop iteration

```js
import iter from 'iteragain/iter';
const it = iter(() => someFunction(1, 2, 3), null);
// Will call `someFunction` with the arguments [1, 2, 3] for each iteration until it returns `null`:
const results = it.toArray();
```

### Accessing elements from an iterator with [arrayLike](https://danieloakman.github.io/iteragain/functions/arrayLike.arrayLike.html)

The `arrayLike` uses a [Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy) that wraps a [seekable](https://danieloakman.github.io/iteragain/functions/seekable.seekable.html) iterator. This allows access to elements from the iterator. This can be useful when you may need to easily search behind the current element, then look ahead, or just access elements by index.

```js
import { arrayLike, range, iter, toArray } from 'iteragain';

const arr = arrayLike(iter(range(100)).map(n => n * n)); // Cached elements: []
arr.length; // Returns 0

arr[4]; // Returns 16. Cached elements: [0, 1, 4, 9, 16]
arr.length; // returns 5

arr[9]; // Returns 81. Cached elements: [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]
arr.length; // Returns 10

// Negative indices are supported, because internally it's just a seekable.
// This will seek starting from the end of the internal cache.
arr[-1]; // Returns 81. Cached elements: [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]
arr.length; // Returns 10

// All other array methods are supported, as it's of type `readonly number[]`.
// Including using it as an iterable:
for (const n of arr) {
  console.log(n);
  if (n > 20) break;
}

// Exhausts the iterator wrapped inside of `arr`. `collected` is just a regular array.
const collected = toArray(arr);
```

### `flatten` and `flatMap` do not flatten strings

Nested strings are treated as atomic values, matching `Array.prototype.flat` / `Array.prototype.flatMap` and Lodash `flatten`. A string returned from `flatMap` is one element, not a sequence of characters.

```js
import { flatten, flatMap } from 'iteragain';

[...flatten(['abc'])]; // ['abc']
[...flatten('abc')]; // ['a', 'b', 'c'] — the root input is iterated as a string iterable, not flattened as a nested value

[...flatMap(['123'], str => str)]; // ['123']
[...flatMap(['123'], str => [...str])]; // ['1', '2', '3'] — spread into an array to split characters
```

## Inspired by

[iterplus](https://www.npmjs.com/package/iterplus), [iterare](https://www.npmjs.com/package/iterare), [lodash](https://www.npmjs.com/package/lodash), [rxjs](https://www.npmjs.com/package/rxjs), [ixjs](https://www.npmjs.com/package/ix) and the Python [itertools](https://docs.python.org/3/library/itertools.html) and [more-itertools](https://pypi.org/project/more-itertools/) modules. See benchmark section for performance against some of these.

## Benchmark

```md
Starting benchmark suite: index.bm.ts
for of loop x 2,831 ops/sec, ±10 ops/sec or ±0.35% (98 runs sampled)
iteragain x 1,853 ops/sec, ±7 ops/sec or ±0.36% (98 runs sampled)
iteragain standalones x 1,740 ops/sec, ±27 ops/sec or ±1.57% (97 runs sampled)
iterare x 1,754 ops/sec, ±31 ops/sec or ±1.76% (96 runs sampled)
rxjs x 1,319 ops/sec, ±7 ops/sec or ±0.50% (96 runs sampled)
ixjs x 873 ops/sec, ±15 ops/sec or ±1.70% (95 runs sampled)
```
