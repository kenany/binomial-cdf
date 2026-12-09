# binomial-cdf

Binomial cumulative distribution function.

## Example

```javascript
import { cdf } from 'binomial-cdf';

cdf(52, 100, 0.5);
// => 0.691350293205374
```

## Installation

```bash
$ npm install binomial-cdf
```

## API

```javascript
import { cdf } from 'binomial-cdf';
```

### `cdf(k: number, n: number, p: number)`

Returns the probability of having **at most** _Number_ `k` successes in _Number_
`n` trials, given that the probability of a success is _Number_ `p`.
