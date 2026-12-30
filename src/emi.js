/**
 * Calculate a loan EMI (Equated Monthly Instalment).
 *
 * Formula:
 *   monthly rate r = annualRatePercent / 12 / 100
 *   EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 * where P is the principal and n is the tenure in months.
 * For a 0% interest rate the EMI is simply P / n.
 *
 * @param {{principal:number, annualRatePercent:number, tenureMonths:number}} input
 * @returns {{emi:number, totalInterest:number, totalPayable:number}}
 */
export function calculateEmi({ principal, annualRatePercent, tenureMonths }) {
  const monthlyRate = annualRatePercent / 12 / 100;

  const emi =
    monthlyRate === 0
      ? principal / tenureMonths
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
        (Math.pow(1 + monthlyRate, tenureMonths) - 1);

  const totalPayable = emi * tenureMonths;
  const totalInterest = totalPayable - principal;

  return { emi, totalInterest, totalPayable };
}

/**
 * Validate raw string values coming from the form.
 * Returns an object of field -> error message (empty when valid),
 * plus the parsed numbers when everything is valid.
 */
export function validateInputs({ amount, rate, tenureYears }) {
  const errors = {};

  const principal = Number(amount);
  const annualRatePercent = Number(rate);
  const years = Number(tenureYears);

  if (amount === '' || Number.isNaN(principal)) {
    errors.amount = 'Enter the loan amount.';
  } else if (principal <= 0) {
    errors.amount = 'Loan amount must be greater than zero.';
  }

  if (rate === '' || Number.isNaN(annualRatePercent)) {
    errors.rate = 'Enter the annual interest rate.';
  } else if (annualRatePercent < 0) {
    errors.rate = 'Interest rate cannot be negative. Use 0 for an interest-free loan.';
  } else if (annualRatePercent > 100) {
    errors.rate = 'Interest rate looks too high. Enter a rate up to 100%.';
  }

  if (tenureYears === '' || Number.isNaN(years)) {
    errors.tenure = 'Enter the tenure in years.';
  } else if (years <= 0) {
    errors.tenure = 'Tenure must be greater than zero.';
  } else if (years > 50) {
    errors.tenure = 'Tenure cannot be more than 50 years.';
  }

  const tenureMonths = Math.round(years * 12);
  if (!errors.tenure && tenureMonths < 1) {
    errors.tenure = 'Tenure must be at least one month.';
  }

  return {
    errors,
    values:
      Object.keys(errors).length === 0
        ? { principal, annualRatePercent, tenureMonths }
        : null,
  };
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatInr(value) {
  return inrFormatter.format(Math.round(value));
}
