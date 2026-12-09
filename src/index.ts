import binomial from 'choose';

/**
 * Calculates the binomial cumulative distribution function.
 *
 * @param k The maximum number of successes. Non-integers are rounded down.
 * @param n The number of trials.
 * @param p The probability of a success in a single trial.
 * @returns The probability of getting at most `k` successes in `n` trials.
 *
 * @example
 * ```ts
 * cdf(52, 100, 0.5);
 * // => 0.691350293205374
 * ```
 */
export function cdf(k: number, n: number, p: number): number {
  const max = Math.floor(k);
  let sum = 0;
  for (let i = 0; i <= max; i++) {
    sum += binomial(n, i) * p ** i * (1 - p) ** (n - i);
  }
  return sum;
}
