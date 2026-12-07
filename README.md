# Loan EMI Calculator

A responsive Loan EMI Calculator built using React, TypeScript, and Vite. This application helps users calculate their monthly loan instalments, total interest payable, and overall repayment amount.

## Features

- Calculate monthly EMI using the standard EMI formula.
- Calculate total interest and total repayment.
- Support zero-interest loans.
- Validate loan amount, interest rate, and tenure.
- Display principal vs. interest breakdown.
- Reset calculator inputs.
- Responsive design for desktop and mobile devices.
- Indian Rupee currency formatting.

## Technology Stack

- React
- TypeScript
- Vite
- CSS
- Lucide React

## Project Structure

```text
src/
├── components/
│   └── LoanBreakdown.tsx
├── utils/
│   └── emiCalculator.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/JeevaJK143/loan-emi-calculator.git
```

Navigate to the project:

```bash
cd loan-emi-calculator
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

## EMI Calculation Formula

The application uses the standard EMI formula:

EMI = [P × r × (1+r)^n] / [(1+r)^n - 1]

Where:

- P = Principal loan amount
- r = Monthly interest rate
- n = Total number of monthly instalments

For zero-interest loans, EMI is calculated as principal divided by the number of months.

## Testing

Tested scenarios include:

- Normal loan EMI calculation.
- Zero-interest loan calculation.
- Empty input validation.
- Negative loan amount validation.
- Reset functionality.
- Responsive layout.

## Author

Developed as part of the Senior Mobile App Developer technical assignment.


## Application Preview

![Loan EMI Calculator](screenshots/emi-calculator.png)
