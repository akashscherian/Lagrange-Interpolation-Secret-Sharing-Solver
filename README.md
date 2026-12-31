# Secret Sharing Solver

Rebuilds a secret number from a few of its pieces, using Shamir's secret sharing idea and Lagrange interpolation. Plain Node.js, no dependencies.

**[Try it in the browser](https://akashscherian.github.io/akash-portfolio/#secret)**

Two points fix one line, three points fix one parabola, and `k` points fix one polynomial of degree `k - 1`. Hide a secret where the curve crosses `x = 0`, give each person one point, and any `k` people can rebuild the curve and read the secret.

## Run it

You need Node.js 18 or newer.

```bash
git clone https://github.com/akashscherian/Lagrange-Interpolation-Secret-Sharing-Solver.git
cd Lagrange-Interpolation-Secret-Sharing-Solver
node lagrange.js
```

```text
Constant Term (c) for Test Case 1: 3
Constant Term (c) for Test Case 2: 28735619723864
```

Run the tests with `node --test`.

## How it works

1. It reads the pieces, called shares, from `testcases.json`. The key is `x`, and `y` is stored as text in any base from 2 to 36.
2. It converts each `y` to a `BigInt`. Normal JavaScript numbers lose digits above 2^53, and a secret that is off by one digit is wrong.
3. It interpolates at `x = 0` with the first `k` shares and keeps an exact fraction until the last step.

```json
{
  "keys": { "n": 4, "k": 3 },
  "1": { "base": "10", "value": "4" },
  "2": { "base": "2", "value": "111" }
}
```

`n` is the number of shares and `k` is how many are needed.

## Limits

- This is a learning project, not a security tool. Real Shamir's secret sharing works in a finite field, and this uses ordinary integers.
- It doesn't detect bad shares. In test case 2, share 7 doesn't fit the curve that the other eight agree on. The answer is still right because only the first six are used.
- It only reads shares numbered 1 to `n`, so share 6 in test case 1 is ignored.

## License

MIT, see [LICENSE](LICENSE).
