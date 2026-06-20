// Tabs ko switch karne ki logic (Simple % aur Discount % ke darmiyan)
function switchTab(tabName) {
  const tabSimple = document.getElementById("tab-simple");
  const tabDiscount = document.getElementById("tab-discount");
  const formSimple = document.getElementById("form-simple");
  const formDiscount = document.getElementById("form-discount");

  if (tabName === "simple") {
    tabSimple.className =
      "w-1/2 pb-3 border-b-2 border-purple-600 text-purple-600 font-bold";
    tabDiscount.className =
      "w-1/2 pb-3 border-b-2 border-transparent text-gray-500 hover:text-purple-600";
    formSimple.classList.remove("hidden");
    formDiscount.classList.add("hidden");
  } else {
    tabDiscount.className =
      "w-1/2 pb-3 border-b-2 border-purple-600 text-purple-600 font-bold";
    tabSimple.className =
      "w-1/2 pb-3 border-b-2 border-transparent text-gray-500 hover:text-purple-600";
    formDiscount.classList.remove("hidden");
    formSimple.classList.add("hidden");
  }
}

// 1. Simple Percentage Ki Calculation
function calculateSimplePercent() {
  const percent = parseFloat(document.getElementById("percent-val").value);
  const total = parseFloat(document.getElementById("total-val").value);
  const resultDiv = document.getElementById("result-simple");
  const resultText = document.getElementById("text-simple-result");

  if (isNaN(percent) || isNaN(total)) {
    alert("Please enter values in both fields! 🤔");
    return;
  }

  // Formula: (Percent / 100) * Total
  const finalResult = ((percent / 100) * total).toFixed(2);

  // `.replace(/\.00$/, '')` is liye lagaya hy taake agar answer round figure ho (jaise 150.00), to woh sirf 150 dikhaye.
  resultText.innerText = `${percent}% of ${total} is ${finalResult.replace(/\.00$/, "")}`;
  resultDiv.classList.remove("hidden");
}

// 2. Discount Ki Calculation
function calculateDiscount() {
  const originalPrice = parseFloat(
    document.getElementById("original-price").value,
  );
  const discountPercent = parseFloat(
    document.getElementById("discount-percent").value,
  );
  const resultDiv = document.getElementById("result-discount");
  const saveText = document.getElementById("text-save");
  const finalPriceText = document.getElementById("text-final-price");

  if (isNaN(originalPrice) || isNaN(discountPercent)) {
    alert("Please enter both price and discount percentage! 🛍️");
    return;
  }

  // Calculations
  const savedAmount = ((discountPercent / 100) * originalPrice).toFixed(2);
  const finalPrice = (originalPrice - savedAmount).toFixed(2);

  saveText.innerText = `Rs. ${savedAmount.replace(/\.00$/, "")}`;
  finalPriceText.innerText = `Rs. ${finalPrice.replace(/\.00$/, "")}`;
  resultDiv.classList.remove("hidden");
}
