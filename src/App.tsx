
import LoanBreakdown from "./components/LoanBreakdown";
import { useState } from "react";
import {
  Calculator,
  IndianRupee,
  Percent,
  CalendarDays,
} from "lucide-react";


import { calculateEmi, type EmiResult } from "./utils/emiCalculator";
import "./App.css";

function App() {
  const [loanAmount, setLoanAmount] = useState("500000");
  const [interestRate, setInterestRate] = useState("10");
  const [tenure, setTenure] = useState("5");

  const [result, setResult] = useState<EmiResult | null>(null);
  const [error, setError] = useState("");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const handleCalculate = () => {
    setError("");
    setResult(null);

    const principal = Number(loanAmount);
    const rate = Number(interestRate);
    const years = Number(tenure);

    if (
      loanAmount.trim() === "" ||
      interestRate.trim() === "" ||
      tenure.trim() === ""
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (!Number.isFinite(principal) || principal <= 0) {
      setError("Loan amount must be greater than zero.");
      return;
    }

    if (!Number.isFinite(rate) || rate < 0) {
      setError("Interest rate cannot be negative.");
      return;
    }

    if (!Number.isFinite(years) || years <= 0) {
      setError("Loan tenure must be greater than zero.");
      return;
    }

    if (!Number.isInteger(years)) {
      setError("Loan tenure must be a whole number of years.");
      return;
    }

    const emiResult = calculateEmi(principal, rate, years);

    if (
      !Number.isFinite(emiResult.monthlyEmi) ||
      !Number.isFinite(emiResult.totalPayment)
    ) {
      setError("Unable to calculate EMI. Please check your inputs.");
      return;
    }

    setResult(emiResult);
  };
  
  const handleReset = () => {
    setLoanAmount("500000");
    setInterestRate("10");
    setTenure("5");
    setResult(null);
    setError("");
  };

  return (
    <main className="app-container">
      <header className="app-header">
        <div className="brand">
          <div className="brand-icon">
            <Calculator size={24} />
          </div>
          <div>
            <h2>Loan Calculator</h2>
            <p>Plan your finances smarter</p>
          </div>
        </div>
      </header>

      <section className="calculator-container">
        <div className="page-heading">
          <span className="eyebrow">FINANCIAL PLANNER</span>
          <h1>Loan EMI Calculator</h1>
          <p>Calculate your monthly payments and total interest.</p>
        </div>

        <div className="calculator-card">
          <div className="input-section">
            <h3>Loan Details</h3>

            <div className="form-group">
              <label>Loan Amount (₹)</label>
              <div className="input-wrapper">
                <IndianRupee size={18} />
                <input
                  id="loanAmount"
                  type="number"
                  min="1"
                  step="1000"
                  value={loanAmount}
                  onChange={(e) => {
                    setLoanAmount(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter loan amount"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Interest Rate (% per annum)</label>
              <div className="input-wrapper">
                <Percent size={18} />

                <input
                  id="interestRate"
                  type="number"
                  min="0"
                  step="0.01"
                  value={interestRate}
                  onChange={(e) => {
                    setInterestRate(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter interest rate"
                />

              </div>
            </div>

            <div className="form-group">
              <label>Loan Tenure (Years)</label>
              <div className="input-wrapper">
                <CalendarDays size={18} />
                <input
                  id="tenure"
                  type="number"
                  min="1"
                  step="1"
                  value={tenure}
                  onChange={(e) => {
                    setTenure(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter tenure"
                />
              </div>
            </div>

            {error && (
              <div className="error-message" role="alert">
                {error}
              </div>
            )}

      
            <button
              className="calculate-button"
              onClick={handleCalculate}
            >
              Calculate EMI
            </button>

            <button
              className="reset-button"
              onClick={handleReset}
              type="button"
            >
              Reset Calculator
            </button>
          </div>

          <div className="result-section">
            <div className="result-header">
              <span>YOUR MONTHLY EMI</span>
              <h2>
                {result
                  ? formatCurrency(result.monthlyEmi)
                  : "₹ 0.00"}
              </h2>
              <p>Estimated monthly repayment</p>
            </div>

            <div className="result-details">
              <div className="result-item">
                <span>Principal Amount</span>
                <strong>
                  {formatCurrency(result?.principalAmount ?? 0)}
                </strong>
              </div>

              <div className="result-item">
                <span>Total Interest</span>
                <strong>
                  {formatCurrency(result?.totalInterest ?? 0)}
                </strong>
              </div>

              <div className="result-item total">
                <span>Total Payment</span>
                <strong>
                  {formatCurrency(result?.totalPayment ?? 0)}
                </strong>
              </div>
            </div>
            <LoanBreakdown result={result} />
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
