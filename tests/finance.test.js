import test from "node:test";
import assert from "node:assert/strict";
import { payment, flatPayment, impliedRate, effectiveRate, schedule } from "../finance.js";

const near = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) < e, `${a} is not close to ${b}`);

test("reducing-balance payment matches a known value", () => near(payment(100000, 0.06, 60), 1933.28));
test("zero rate splits the amount evenly", () => near(payment(1200, 0, 12), 100));
test("flat payment", () => near(flatPayment(100000, 0.03, 60), 1916.67));
test("implied rate reverses the payment formula", () =>
  near(impliedRate(100000, payment(100000, 0.075, 48), 48), 0.075, 1e-6));
test("a flat rate costs more than it looks", () => {
  const real = impliedRate(100000, flatPayment(100000, 0.03, 60), 60);
  assert.ok(real > 0.055 && real < 0.057, String(real));
});
test("effective rate matches the discount rate in SAMA's APR formula", () => {
  const pay = flatPayment(100000, 0.03, 60), x = effectiveRate(impliedRate(100000, pay, 60));
  near(x, 0.0579, 0.00005);
  near(Array.from({ length: 60 }, (_, i) => pay / (1 + x) ** ((i + 1) / 12)).reduce((a, b) => a + b), 100000);
});
test("fees raise the implied rate", () => {
  const pay = flatPayment(100000, 0.03, 60);
  assert.ok(impliedRate(99000, pay, 60) > impliedRate(100000, pay, 60));
});
test("schedule repays everything", () => {
  const rows = schedule(50000, 0.08, 36);
  near(rows.at(-1).balance, 0);
  near(rows.reduce((s, r) => s + r.principal, 0), 50000);
});
test("invalid input is rejected", () => {
  assert.throws(() => payment(0, 0.05, 12), RangeError);
  assert.throws(() => payment(1000, 0.05, 1.5), RangeError);
});
