import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateEmi, validateInputs } from './emi.js';

test('calculates EMI for a known loan (₹5,00,000 at 10% for 5 years)', () => {
  const { emi, totalInterest, totalPayable } = calculateEmi({
    principal: 500000,
    annualRatePercent: 10,
    tenureMonths: 60,
  });
  // Known value: EMI ≈ ₹10,624
  assert.ok(Math.abs(emi - 10624) < 1, `EMI was ${emi}`);
  assert.ok(Math.abs(totalPayable - emi * 60) < 0.01);
  assert.ok(Math.abs(totalInterest - (totalPayable - 500000)) < 0.01);
});

test('zero interest splits the principal evenly', () => {
  const { emi, totalInterest, totalPayable } = calculateEmi({
    principal: 120000,
    annualRatePercent: 0,
    tenureMonths: 12,
  });
  assert.equal(emi, 10000);
  assert.equal(totalInterest, 0);
  assert.equal(totalPayable, 120000);
});

test('higher rate means higher EMI', () => {
  const low = calculateEmi({ principal: 100000, annualRatePercent: 8, tenureMonths: 36 });
  const high = calculateEmi({ principal: 100000, annualRatePercent: 14, tenureMonths: 36 });
  assert.ok(high.emi > low.emi);
});

test('validation rejects empty, zero and negative inputs', () => {
  assert.ok(validateInputs({ amount: '', rate: '10', tenureYears: '5' }).errors.amount);
  assert.ok(validateInputs({ amount: '0', rate: '10', tenureYears: '5' }).errors.amount);
  assert.ok(validateInputs({ amount: '-1000', rate: '10', tenureYears: '5' }).errors.amount);
  assert.ok(validateInputs({ amount: '100000', rate: '-1', tenureYears: '5' }).errors.rate);
  assert.ok(validateInputs({ amount: '100000', rate: '10', tenureYears: '0' }).errors.tenure);
  assert.ok(validateInputs({ amount: 'abc', rate: '10', tenureYears: '5' }).errors.amount);
});

test('validation accepts 0% interest and converts years to months', () => {
  const { errors, values } = validateInputs({ amount: '120000', rate: '0', tenureYears: '1' });
  assert.deepEqual(errors, {});
  assert.deepEqual(values, { principal: 120000, annualRatePercent: 0, tenureMonths: 12 });
});
