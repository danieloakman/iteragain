import ProductIterator from './internal/ProductIterator';
import type { IteratorOrIterable } from './types';
import toIterator from './toIterator';

/**
 * Returns the cartesian product of the input `iterators`.
 * @param iterators Other iterators.
 * @param repeat Optional number of times to repeat the input `iterators` (default: 1).
 * @see https://docs.python.org/3/library/itertools.html#itertools.product for more info, as it does the same.
 * @example
 * ```js
 * [...product([range(2)], 2)]; // [[0, 0], [0, 1], [1, 0], [1, 1]]
 * [...product(2)([range(2)])]; // [[0, 0], [0, 1], [1, 0], [1, 1]]
 * ```
 */
export type ItOrCurriedProduct<T> =
  | IterableIterator<T[]>
  | ((iterators: IteratorOrIterable<T>[]) => IterableIterator<T[]>);
export function product<T>(iterators: IteratorOrIterable<T>[], repeat?: number): IterableIterator<T[]>;
export function product<T>(repeat?: number): (iterators: IteratorOrIterable<T>[]) => IterableIterator<T[]>;
export function product(...args: any[]): ItOrCurriedProduct<any> {
  if (!args.length || typeof args[0] === 'number') return it => product(it, args[0]);
  return new ProductIterator(args[0].map(toIterator) as Iterator<any>[], args[1] ?? 1);
}

export default product;
