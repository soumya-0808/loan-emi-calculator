# LoanWise: Loan EMI Calculator

A responsive React web app that calculates the monthly Equated Monthly Instalment (EMI), total interest and total amount payable for a fixed-rate loan.

## Features

- Inputs for loan amount, annual interest rate and tenure in years.
- Live EMI calculation using the standard reducing-balance EMI formula.
- Displays monthly EMI, total interest and total repayment.
- Validates empty, negative and out-of-range inputs.
- Handles a 0% interest rate without a divide-by-zero error.
- Responsive layout for desktop and mobile.
- Reset button and accessible form labels.
- Unit tests for the calculation logic.

## Tech stack

- React 18
- Vite
- JavaScript
- CSS
- Vitest

## Run locally

1. Install [Node.js](https://nodejs.org/) (LTS recommended).
2. Extract this project and open the project folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed in the terminal, usually `http://localhost:5173`.

## Run tests

```bash
npm test
```

## Create a production build

```bash
npm run build
```

The optimized production files are generated in the `dist/` folder. Preview them locally with:

```bash
npm run preview
```

## EMI calculation

For a loan principal `P`, monthly interest rate `r` and number of monthly payments `n`:

```text
EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
```

The annual percentage rate is converted to a monthly decimal rate:

```text
r = annual interest rate / 12 / 100
n = tenure in years × 12
```

For a 0% interest rate, EMI is calculated as `P / n`.

```text
Total repayment = EMI × n
Total interest  = Total repayment - P
```

## Assumptions

- Interest rate is fixed for the full tenure.
- Repayments are monthly.
- Tenure is entered in years and converted to whole monthly instalments.
- Results are estimates and do not include processing fees, insurance, taxes or other lender charges.

## Suggested GitHub submission

Create a public GitHub repository named `loan-emi-calculator`, upload the project files (or push this folder using Git), and include the repository URL in your submission.

```bash
git init
git add .
git commit -m "Build responsive loan EMI calculator"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/loan-emi-calculator.git
git push -u origin main
```
