# Loan EMI Calculator

A small, accessible loan EMI (Equated Monthly Instalment) calculator built
with React and Vite.

Enter the **loan amount**, **annual interest rate** and **tenure in years**,
and the calculator shows the **monthly EMI**, **total interest** and
**total payable**, updating live as you type. Amounts are formatted in
Indian Rupees (₹) using the `en-IN` locale.

## Formula

```text
monthly rate r = annual interest rate / 12 / 100
tenure n       = tenure in years × 12   (months)
EMI            = P × r × (1 + r)^n ÷ ((1 + r)^n − 1)
total payable  = EMI × n
total interest = total payable − P
```

For a 0% interest rate the EMI is simply `P ÷ n`, which avoids dividing
by zero in the main formula.

Example: ₹5,00,000 at 10% per year for 5 years gives an EMI of about
₹10,624 per month.

## Features

- Live results as you type — no submit button needed
- Clear validation messages for empty, zero, negative or unrealistic
  inputs (for example a rate above 100% or a tenure above 50 years)
- 0% interest handled correctly
- Accessible: every input has a label, hints and errors are linked with
  `aria-describedby`, invalid fields use `aria-invalid`, results are
  announced with `aria-live`, and focus is clearly visible for keyboard
  users
- Responsive layout that works on mobile and desktop
- Calculation logic kept in a separate pure module (`src/emi.js`) so it
  can be unit tested without rendering the UI

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

To build for production:

```bash
npm run build
```

## Testing

Unit tests for the calculation and validation helpers use Node's built-in
test runner:

```bash
npm test
```

The tests cover:

- a known loan value (₹5,00,000 at 10% for 5 years → EMI ≈ ₹10,624)
- the 0% interest case (principal split evenly, zero total interest)
- a higher rate producing a higher EMI
- validation rejecting empty, zero, negative and non-numeric inputs
- years being converted to months correctly

Manual checks I would also do:

- type invalid values (blank, 0, negative, very large) and confirm a
  helpful message appears and no broken result is shown
- use only the keyboard (Tab / Shift+Tab) to move through the fields and
  confirm focus is visible and results update
- check the layout on a narrow mobile width and on desktop
- open it in Chrome, Edge and Firefox to confirm consistent behaviour

## Project structure

```text
index.html          Page shell
src/main.jsx        React entry point
src/App.jsx         Calculator UI component
src/emi.js          EMI formula, validation and INR formatting (pure logic)
src/emi.test.js     Unit tests for the logic
src/styles.css      Responsive, accessible styling
```

Built by Tushar Bhalerao.
