/**
 * Calculates a fixed-rate monthly EMI.
 * @param {number} principal Loan amount
 * @param {number} annualRate Annual interest rate in percent
 * @param {number} months Loan tenure in months
 * @returns {{ emi: number, totalPayment: number, totalInterest: number }}
 */
export function calculateEMI(principal, annualRate, months) {
  if (![principal, annualRate, months].every(Number.isFinite)) {
    throw new Error("All values must be valid numbers.");
  }
  if (principal <= 0 || annualRate < 0 || months <= 0) {
    throw new Error("Amount and tenure must be positive; interest cannot be negative.");
  }

  const monthlyRate = annualRate / 12 / 100;
  const emi = monthlyRate === 0
    ? principal / months
    : principal * monthlyRate * (1 + monthlyRate) ** months /
      ((1 + monthlyRate) ** months - 1);

  const totalPayment = emi * months;
  return {
    emi,
    totalPayment,
    totalInterest: totalPayment - principal
  };
}