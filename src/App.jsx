import React, { useMemo, useState } from "react";
import { Calculator, IndianRupee, Percent, CalendarDays, RotateCcw, Info } from "lucide-react";
import { calculateEMI } from "./utils/emi.js";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

function formatMoney(value) {
  return currency.format(Number.isFinite(value) ? value : 0);
}

function App() {
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5");
  const [touched, setTouched] = useState(false);

  const errors = useMemo(() => {
    const next = {};
    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    if (amount.trim() === "" || !Number.isFinite(principal) || principal <= 0) {
      next.amount = "Enter a loan amount greater than ₹0.";
    } else if (principal > 1000000000) {
      next.amount = "Loan amount cannot exceed ₹100 crore.";
    }

    if (rate.trim() === "" || !Number.isFinite(annualRate) || annualRate < 0) {
      next.rate = "Enter an interest rate of 0% or more.";
    } else if (annualRate > 100) {
      next.rate = "Interest rate cannot exceed 100%.";
    }

    if (tenure.trim() === "" || !Number.isFinite(years) || years <= 0) {
      next.tenure = "Enter a tenure greater than 0 years.";
    } else if (years > 50) {
      next.tenure = "Tenure cannot exceed 50 years.";
    }
    return next;
  }, [amount, rate, tenure]);

  const isValid = Object.keys(errors).length === 0;
  const result = useMemo(() => {
    if (!isValid) return null;
    return calculateEMI(Number(amount), Number(rate), Math.round(Number(tenure) * 12));
  }, [amount, rate, tenure, isValid]);

  const update = (setter) => (event) => {
    setter(event.target.value);
    setTouched(true);
  };

  const reset = () => {
    setAmount("1000000");
    setRate("8.5");
    setTenure("5");
    setTouched(false);
  };

  const showError = (field) => touched && errors[field];

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="LoanWise home">
          <span className="brand-mark"><Calculator size={19} strokeWidth={2.3} /></span>
          <span>LoanWise</span>
        </a>
        <span className="topbar-note">Simple loan planning</span>
      </header>

      <section className="intro">
        <div className="eyebrow"><span className="eyebrow-dot" /> FINANCIAL PLANNING TOOL</div>
        <h1>Loan EMI <span>Calculator</span></h1>
        <p>Plan your repayments with a clear view of your monthly EMI and total loan cost.</p>
      </section>

      <section className="calculator-layout" aria-label="Loan EMI calculator">
        <div className="input-card">
          <div className="card-heading">
            <div>
              <h2>Loan details</h2>
              <p>Enter your loan information below.</p>
            </div>
            <button className="reset-button" type="button" onClick={reset}>
              <RotateCcw size={15} /> Reset
            </button>
          </div>

          <div className="field-group">
            <label htmlFor="amount">Loan amount</label>
            <div className={`input-wrap ${showError("amount") ? "has-error" : ""}`}>
              <span className="input-prefix"><IndianRupee size={17} /></span>
              <input id="amount" type="number" min="1" max="1000000000" step="1000"
                inputMode="decimal" value={amount} onChange={update(setAmount)}
                aria-invalid={Boolean(showError("amount"))} aria-describedby="amount-help amount-error" />
              <span className="input-suffix">INR</span>
            </div>
            <div className="field-meta"><span id="amount-help">Principal amount</span><span>Up to ₹100 Cr</span></div>
            {showError("amount") && <p className="error-text" id="amount-error">{errors.amount}</p>}
          </div>

          <div className="field-group">
            <label htmlFor="rate">Annual interest rate</label>
            <div className={`input-wrap ${showError("rate") ? "has-error" : ""}`}>
              <span className="input-prefix"><Percent size={17} /></span>
              <input id="rate" type="number" min="0" max="100" step="0.01"
                inputMode="decimal" value={rate} onChange={update(setRate)}
                aria-invalid={Boolean(showError("rate"))} aria-describedby="rate-help rate-error" />
              <span className="input-suffix">per year</span>
            </div>
            <div className="field-meta"><span id="rate-help">Interest charged annually</span><span>0% to 100%</span></div>
            {showError("rate") && <p className="error-text" id="rate-error">{errors.rate}</p>}
          </div>

          <div className="field-group">
            <label htmlFor="tenure">Loan tenure</label>
            <div className={`input-wrap ${showError("tenure") ? "has-error" : ""}`}>
              <span className="input-prefix"><CalendarDays size={17} /></span>
              <input id="tenure" type="number" min="0.1" max="50" step="0.5"
                inputMode="decimal" value={tenure} onChange={update(setTenure)}
                aria-invalid={Boolean(showError("tenure"))} aria-describedby="tenure-help tenure-error" />
              <span className="input-suffix">years</span>
            </div>
            <div className="field-meta"><span id="tenure-help">Repayment period</span><span>Up to 50 years</span></div>
            {showError("tenure") && <p className="error-text" id="tenure-error">{errors.tenure}</p>}
          </div>

          <div className="hint"><Info size={16} /><span>Estimates use a fixed annual interest rate and monthly repayments.</span></div>
        </div>

        <aside className="result-card" aria-live="polite">
          <div className="result-top">
            <div className="result-icon"><Calculator size={20} /></div>
            <span className="result-label">YOUR REPAYMENT SUMMARY</span>
          </div>
          {result ? (
            <>
              <div className="emi-block">
                <span className="metric-caption">Monthly EMI</span>
                <strong>{formatMoney(result.emi)}</strong>
                <span className="metric-sub">for {Math.round(Number(tenure) * 12)} monthly payments</span>
              </div>
              <div className="result-divider" />
              <div className="summary-row">
                <span>Total interest</span>
                <strong>{formatMoney(result.totalInterest)}</strong>
              </div>
              <div className="summary-row">
                <span>Total amount payable</span>
                <strong>{formatMoney(result.totalPayment)}</strong>
              </div>
              <div className="cost-visual" aria-label="Principal and interest breakdown">
                <div className="cost-bar">
                  <span style={{ width: `${(Number(amount) / result.totalPayment) * 100}%` }} />
                </div>
                <div className="legend">
                  <span><i className="principal-dot" /> Principal</span>
                  <span><i className="interest-dot" /> Interest</span>
                </div>
              </div>
            </>
          ) : (
            <div className="invalid-state">
              <div className="invalid-icon"><Info size={22} /></div>
              <h3>Check your loan details</h3>
              <p>Enter valid values in all three fields to see your EMI estimate.</p>
            </div>
          )}
          <p className="disclaimer">This calculator provides an estimate. Actual loan terms may vary by lender, fees and rate type.</p>
        </aside>
      </section>

      <footer className="footer">
        <span>LoanWise <span className="footer-separator">•</span> Loan EMI Calculator</span>
        <span>Made for clearer financial planning</span>
      </footer>
    </main>
  );
}

export default App;