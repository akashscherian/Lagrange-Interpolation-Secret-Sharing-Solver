# Shamir's Secret Sharing: Constant Term Solver

Recovers the secret (the constant term `c`) of a hidden polynomial from a few of its points, using Lagrange interpolation. Written in plain Node.js with no dependencies.

**The idea:** two points are enough to draw one line, three points fix one parabola, and `k` points fix one polynomial of degree `k - 1`. Hide a secret where the curve crosses `x = 0`, give each person one point, and any `k` people can rebuild the curve and read the secret.

## Run it

```bash
node lagrange.js
```

```text
Constant Term (c) for Test Case 1: 3
Constant Term (c) for Test Case 2: 28735619723864
```

## Test it

```bash
node --test
```

## How it works

1. Reads shares from `testcases.json`. The key is `x`; `y` is stored as text in any base from 2 to 36.
2. Decodes each `y` to a `BigInt`.
3. Interpolates at `x = 0` using the first `k` shares, keeping an exact fraction until the last step.

```json
{
  "keys": { "n": 4, "k": 3 },
  "1": { "base": "10", "value": "4" },
  "2": { "base": "2", "value": "111" }
}
```

`n` is the number of shares and `k` is how many are needed.

## Why BigInt

JavaScript's normal numbers lose digits above 2^53 (about 9 quadrillion). A secret that is off by one digit is a wrong secret, so all arithmetic here is exact.

## Limitations

- This is a learning project, not a security tool. Real Shamir's Secret Sharing works in a finite field; this uses ordinary integers.
- It uses the first `k` shares and does not detect bad ones. In test case 2, different sets of shares give different answers, so at least one share there is corrupt.

## License

MIT, see [LICENSE](LICENSE).
