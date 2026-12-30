import { useMemo, useState } from 'react';
import { calculateEmi, validateInputs, formatInr } from './emi.js';

function Field({ id, label, hint, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error && (
        <p className="hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('10');
  const [tenureYears, setTenureYears] = useState('5');
  const [touched, setTouched] = useState({});

  const { errors, values } = useMemo(
    () => validateInputs({ amount, rate, tenureYears }),
    [amount, rate, tenureYears],
  );

  const result = useMemo(
    () => (values ? calculateEmi(values) : null),
    [values],
  );

  const showError = (field) => (touched[field] ? errors[field] : undefined);

  const inputProps = (field, value, setter) => ({
    id: field,
    value,
    onChange: (event) => setter(event.target.value),
    onBlur: () => setTouched((prev) => ({ ...prev, [field]: true })),
    'aria-invalid': Boolean(showError(field)),
    'aria-describedby': showError(field)
      ? `${field}-error`
      : `${field}-hint`,
  });

  return (
    <main className="page">
      <section className="card" aria-labelledby="page-title">
        <h1 id="page-title">Loan EMI Calculator</h1>
        <p className="subtitle">
          Enter the loan amount, annual interest rate and tenure. Your monthly
          EMI, total interest and total payable update live as you type.
        </p>

        <form noValidate onSubmit={(event) => event.preventDefault()}>
          <Field
            id="amount"
            label="Loan amount (₹)"
            hint="For example, 500000 for a ₹5 lakh loan."
            error={showError('amount')}
          >
            <input
              {...inputProps('amount', amount, setAmount)}
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              autoComplete="off"
            />
          </Field>

          <Field
            id="rate"
            label="Annual interest rate (%)"
            hint="Use 0 for an interest-free loan."
            error={showError('rate')}
          >
            <input
              {...inputProps('rate', rate, setRate)}
              type="number"
              inputMode="decimal"
              min="0"
              max="100"
              step="any"
              autoComplete="off"
            />
          </Field>

          <Field
            id="tenure"
            label="Tenure (years)"
            hint="For example, 5 for five years (60 monthly payments)."
            error={showError('tenure')}
          >
            <input
              {...inputProps('tenure', tenureYears, setTenureYears)}
              type="number"
              inputMode="decimal"
              min="0"
              max="50"
              step="any"
              autoComplete="off"
            />
          </Field>
        </form>

        <section
          className="results"
          aria-label="EMI results"
          aria-live="polite"
        >
          {result ? (
            <dl>
              <div className="result highlight">
                <dt>Monthly EMI</dt>
                <dd>{formatInr(result.emi)}</dd>
              </div>
              <div className="result">
                <dt>Total interest</dt>
                <dd>{formatInr(result.totalInterest)}</dd>
              </div>
              <div className="result">
                <dt>Total payable</dt>
                <dd>{formatInr(result.totalPayable)}</dd>
              </div>
            </dl>
          ) : (
            <p className="placeholder">
              Fix the highlighted fields above to see your EMI.
            </p>
          )}
        </section>

        <p className="note">
          EMI = P × r × (1 + r)<sup>n</sup> ÷ ((1 + r)<sup>n</sup> − 1),
          where r is the monthly interest rate and n is the tenure in months.
        </p>
      </section>
    </main>
  );
}
