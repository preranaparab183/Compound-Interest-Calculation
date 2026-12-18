// Static input values
const principal = 10000;        // P: initial principal amount
const annualRate = 0.08;        // r: annual interest rate (8% as a decimal)
const compoundsPerYear = 4;     // n: quarterly compounding
const timeInYears = 3;          // t: time in years

// Formula: A = P * (1 + (r / n))^(n * t)
const base = 1 + annualRate / compoundsPerYear;
const exponent = compoundsPerYear * timeInYears;
const totalAmount = principal * Math.pow(base, exponent);

// Compound interest earned
const compoundInterest = totalAmount - principal;

// Output results
console.log(`Principal (P): $${principal.toFixed(2)}`);
console.log(`Annual Rate (r): ${(annualRate * 100).toFixed(2)}%`);
console.log(`Compounds/Year (n): ${compoundsPerYear}`);
console.log(`Time (t): ${timeInYears} years`);
console.log(`Total Amount (A): $${totalAmount.toFixed(2)}`);
console.log(`Compound Interest (CI): $${compoundInterest.toFixed(2)}`);
