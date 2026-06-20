function calculateTax(type) {
  const amount = parseFloat(document.getElementById("tax-amount").value);
  const rate = parseFloat(document.getElementById("tax-rate").value);
  const resultDiv = document.getElementById("tax-result");
  const taxValText = document.getElementById("text-tax-val");
  const totalText = document.getElementById("text-total-tax-price");

  if (isNaN(amount) || isNaN(rate)) {
    alert("Please enter both Amount and Tax Rate! 📝");
    return;
  }

  let taxAmount = 0;
  let totalAmount = 0;

  if (type === "add") {
    // Formula: Amount * (Rate / 100)
    taxAmount = amount * (rate / 100);
    totalAmount = amount + taxAmount;
  } else {
    // Formula: Amount - (Amount * (100 / (100 + Rate)))
    totalAmount = amount / (1 + rate / 100);
    taxAmount = amount - totalAmount;
  }

  // Exact matching internal variable computation engines safely wrapped inside template layouts
  taxValText.innerText = `Rs. ${taxAmount.toFixed(2).replace(/\.00$/, "")}`;
  totalText.innerText = `Rs. ${totalAmount.toFixed(2).replace(/\.00$/, "")}`;

  // Make output node instance visible seamlessly onto the main view layout pipeline
  resultDiv.classList.remove("hidden");
}
