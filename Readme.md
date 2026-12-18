# JavaScript - Compound Interest Calculation

A simple JavaScript program that calculates compound interest using static values, variables, and arithmetic operators.

## Objective

Calculate the total amount (`A`) and compound interest (`CI`) for a static set of inputs using the compound interest formula:

$$A = P\left(1 + \frac{r}{n}\right)^{nt}$$

- **A**: Final amount after interest
- **P**: Principal (initial investment)
- **r**: Annual interest rate (as a decimal, e.g., `0.08` for `8%`)
- **n**: Number of times interest is compounded per year
- **t**: Time the money is invested (in years)

## Files

- `compoundInterest.js` — Calculates and logs the total amount and compound interest.
- `README.md` — Project documentation.

## How to Run

1. Make sure [Node.js](https://nodejs.org/) is installed.
2. Run the script from your terminal:

```bash
node compoundInterest.js
```

## Example Output

```text
Principal (P): $10000.00
Annual Rate (r): 8.00%
Compounds/Year (n): 4
Time (t): 3 years
Total Amount (A): $12682.42
Compound Interest (CI): $2682.42
```
