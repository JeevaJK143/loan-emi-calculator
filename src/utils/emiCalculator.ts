
export interface EmiResult {
  monthlyEmi: number;
  principalAmount: number;
  totalInterest: number;
  totalPayment: number;
}

export function calculateEmi(
  principal: number,
  annualInterestRate: number,
  tenureYears: number
): EmiResult {
  const months = tenureYears * 12;
  const monthlyRate = annualInterestRate / 12 / 100;

  let monthlyEmi: number;

  // Handle zero-interest loans separately
  if (monthlyRate === 0) {
    monthlyEmi = principal / months;
  } else {
    const power = Math.pow(1 + monthlyRate, months);

    monthlyEmi =
      (principal * monthlyRate * power) / (power - 1);
  }

  const totalPayment = monthlyEmi * months;
  const totalInterest = totalPayment - principal;

  return {
    monthlyEmi,
    principalAmount: principal,
    totalInterest,
    totalPayment,
  };
}
