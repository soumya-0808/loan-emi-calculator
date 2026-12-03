import { describe, expect, it } from "vitest";
import { calculateEMI } from "./emi.js";

describe("calculateEMI", () => {
  it("calculates EMI, total payment and interest for a standard loan", () => {
    const result = calculateEMI(1000000, 8.5, 60);
    expect(result.emi).toBeCloseTo(20517.0, 0);
    expect(result.totalPayment).toBeCloseTo(result.emi * 60, 5);
    expect(result.totalInterest).toBeCloseTo(result.totalPayment - 1000000, 5);
  });

  it("handles a zero-interest loan", () => {
    const result = calculateEMI(120000, 0, 12);
    expect(result.emi).toBe(10000);
    expect(result.totalInterest).toBe(0);
    expect(result.totalPayment).toBe(120000);
  });

  it("rejects invalid values", () => {
    expect(() => calculateEMI(0, 8, 12)).toThrow();
    expect(() => calculateEMI(1000, -1, 12)).toThrow();
    expect(() => calculateEMI(1000, 8, 0)).toThrow();
  });
});