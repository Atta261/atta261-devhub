document.addEventListener("DOMContentLoaded", () => {
  // Elements Bindings
  const loanAmount = document.getElementById("loan-amount");
  const amountSlider = document.getElementById("loan-amount-slider");

  const interestRate = document.getElementById("interest-rate");
  const rateSlider = document.getElementById("interest-rate-slider");

  const loanTerm = document.getElementById("loan-term");
  const termSlider = document.getElementById("loan-term-slider");
  const termType = document.getElementById("term-type");

  const emiResult = document.getElementById("monthly-emi");
  const totalInterest = document.getElementById("total-interest");
  const totalPayment = document.getElementById("total-payment");

  // Core Formula Calculation Function
  function calculateLoan() {
    const p = parseFloat(loanAmount.value);
    const rAnnual = parseFloat(interestRate.value);
    let n = parseFloat(loanTerm.value);

    // If inputs are invalid or zero, clear the displays safely
    if (
      isNaN(p) ||
      isNaN(rAnnual) ||
      isNaN(n) ||
      p <= 0 ||
      rAnnual < 0 ||
      n <= 0
    ) {
      emiResult.textContent = "0.00";
      totalInterest.textContent = "0.00";
      totalPayment.textContent = "0.00";
      return;
    }

    // If 'years' is selected, convert to total months
    if (termType.value === "years") {
      n = n * 12;
    }

    // Monthly interest rate calculation
    const rMonthly = rAnnual / 12 / 100;

    let emi = 0;
    if (rMonthly === 0) {
      emi = p / n;
    } else {
      // Formula: P * r * (1+r)^n / ((1+r)^n - 1)
      const x = Math.pow(1 + rMonthly, n);
      emi = (p * rMonthly * x) / (x - 1);
    }

    const totalCost = emi * n;
    const totalIntPayable = totalCost - p;

    // Standard Currency/Decimal Formatting
    const format = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    // Injected Output Rendering
    emiResult.textContent = format.format(emi);
    totalInterest.textContent = format.format(totalIntPayable);
    totalPayment.textContent = format.format(totalCost);
  }

  // Two-Way Sync Bindings: Input Fields + Sliders
  amountSlider.addEventListener("input", () => {
    loanAmount.value = amountSlider.value;
    calculateLoan();
  });
  loanAmount.addEventListener("input", () => {
    amountSlider.value = loanAmount.value;
    calculateLoan();
  });

  rateSlider.addEventListener("input", () => {
    interestRate.value = rateSlider.value;
    calculateLoan();
  });
  interestRate.addEventListener("input", () => {
    rateSlider.value = interestRate.value;
    calculateLoan();
  });

  termSlider.addEventListener("input", () => {
    loanTerm.value = termSlider.value;
    calculateLoan();
  });
  loanTerm.addEventListener("input", () => {
    termSlider.value = loanTerm.value;
    calculateLoan();
  });

  termType.addEventListener("change", calculateLoan);

  // Immediate initial run to output values upon page startup loading
  calculateLoan();
});
