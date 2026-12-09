import { cdf } from 'binomial-cdf';
import { describe, expect, it } from 'vitest';

describe('cdf', () => {
  it('should be a function', () => {
    expect(cdf).toBeTypeOf('function');
  });

  it.each([
    [52, 100, 1 / 2, 0.691_350_293_205_374],
    [0, 5, 1 / 4, 0.237_304_687_5],
    [1, 5, 1 / 4, 0.632_812_5],
    [2, 5, 1 / 4, 0.896_484_375],
    [3, 5, 1 / 4, 0.984_375],
    [4, 5, 1 / 4, 0.999_023_437_5],
    [5, 5, 1 / 4, 1],
  ])('should calculate cdf(%d, %d, %d)', (k, n, p, expected) => {
    expect(cdf(k, n, p)).toBe(expected);
  });
});
