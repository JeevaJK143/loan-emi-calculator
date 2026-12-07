
import type { EmiResult } from "../utils/emiCalculator";

interface LoanBreakdownProps {
  result: EmiResult | null;
}

function LoanBreakdown({ result }: LoanBreakdownProps) {
  if (!result) {
    return (
      <div className="breakdown-empty">
        Calculate your EMI to see the loan breakdown.
      </div>
    );
  }

  const principalPercentage =
    (result.principalAmount / result.totalPayment) * 100;

  const interestPercentage =
    (result.totalInterest / result.totalPayment) * 100;

  return (
    <div className="breakdown-container">
      <h3>Payment Breakdown</h3>

      <div
        className="breakdown-bar"
        role="img"
        aria-label={`Principal ${principalPercentage.toFixed(1)} percent,
          interest ${interestPercentage.toFixed(1)} percent`}
      >
        <div
          className="principal-bar"
          style={{ width: `${principalPercentage}%` }}
        />

        <div
          className="interest-bar"
          style={{ width: `${interestPercentage}%` }}
        />
      </div>

      <div className="breakdown-legend">
        <div>
          <span className="legend-dot principal-dot" />
          <span>Principal</span>
          <strong>{principalPercentage.toFixed(1)}%</strong>
        </div>

        <div>
          <span className="legend-dot interest-dot" />
          <span>Interest</span>
          <strong>{interestPercentage.toFixed(1)}%</strong>
        </div>
      </div>
    </div>
  );
}

export default LoanBreakdown;
