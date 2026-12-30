// Pure financing maths, shared by the page and the tests.

/** Fixed monthly payment for a yearly reducing-balance rate (0.06 = 6%). */
export function payment(principal, annualRate, months) {
  check(principal, months);
  const r = annualRate / 12;
  return r === 0 ? principal / months : (principal * r) / (1 - (1 + r) ** -months);
}

/** Monthly payment when profit is charged on the full amount for the whole term. */
export function flatPayment(principal, flatRate, months) {
  check(principal, months);
  return (principal * (1 + (flatRate * months) / 12)) / months;
}

/**
 * Yearly rate (monthly rate x 12) that makes the payments worth `received` today.
 * Pass the amount after fees to include the fees in the cost.
 */
export function impliedRate(received, monthlyPayment, months) {
  check(received, months);
  if (monthlyPayment * months < received - 1e-9) throw new RangeError("payments do not repay the amount");
  let low = 0, high = 10; // 0% to 1000% a year
  for (let i = 0; i < 200; i++) {
    const mid = (low + high) / 2;
    payment(received, mid, months) < monthlyPayment ? (low = mid) : (high = mid);
  }
  return (low + high) / 2;
}

/** Yearly rate with compounding, the basis of the APR in SAMA rule 45025707 (Article 6). */
export const effectiveRate = nominal => (1 + nominal / 12) ** 12 - 1;

/** Month-by-month split of each payment into profit and principal. */
export function schedule(principal, annualRate, months) {
  const pay = payment(principal, annualRate, months);
  let balance = principal;
  return Array.from({ length: months }, (_, i) => {
    const profit = (balance * annualRate) / 12;
    balance = Math.max(balance - (pay - profit), 0);
    return { month: i + 1, payment: pay, profit, principal: pay - profit, balance };
  });
}

function check(principal, months) {
  if (!(principal > 0)) throw new RangeError("amount must be positive");
  if (!Number.isInteger(months) || months < 1) throw new RangeError("months must be a whole number above 0");
}
