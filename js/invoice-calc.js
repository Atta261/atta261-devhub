// System boot initializing configurations setup
window.onload = () => {
  // 📅 Auto-set current date securely
  const dateInput = document.getElementById("invoice-date");
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInput.value = `${yyyy}-${mm}-${dd}`;
  }

  // Load initial placeholder starter items for preview experience
  injectStarterInvoiceRows();
};

// Injection matrix database logic for starter presentation mode template items
function injectStarterInvoiceRows() {
  const defaultDataItems = [
    { desc: "Suaid (1KG Rice)", qty: 2, rate: 1500, tax: 10 },
    { desc: "Logo Design Service", qty: 1, rate: 5000, tax: 5 },
    { desc: "Premium Wireless Mouse", qty: 5, rate: 1200, tax: 10 },
  ];

  defaultDataItems.forEach((item) => {
    addNewLineItemRow(item.desc, item.qty, item.rate, item.tax);
  });
}

// Core architectural framework controller to spawn interactive dynamic table line rows
function addNewLineItemRow(desc = "", qty = 1, rate = 0, tax = 0) {
  const container = document.getElementById("invoice-rows-container");
  const uniquelyGeneratedRowId =
    "row-" + Date.now() + "-" + Math.floor(Math.random() * 1000);

  const tableRowHTML = `
        <tr id="${uniquelyGeneratedRowId}" class="group transition-colors hover:bg-slate-50/50 print:hover:bg-transparent">
            <td class="py-3 px-4">
                <input type="text" value="${desc}" placeholder="Enter item description..." class="w-full font-bold text-gray-700 bg-transparent focus:outline-none border-b border-transparent focus:border-rose-500 py-0.5 placeholder-gray-300 transition-colors">
            </td>
            
            <td class="py-3 text-center">
                <input type="number" value="${qty}" min="0" oninput="calculateInvoiceTotals()" class="invoice-item-qty w-14 text-center font-bold text-gray-700 focus:outline-none bg-slate-50/50 border border-gray-200/80 rounded-xl py-1 focus:bg-white focus:border-rose-500 transition-all print:bg-transparent print:border-none">
            </td>
            
            <td class="py-3 text-right">
                <input type="number" value="${rate}" min="0" step="any" oninput="calculateInvoiceTotals()" class="invoice-item-rate w-24 text-right font-bold text-gray-700 focus:outline-none bg-slate-50/50 border border-gray-200/80 rounded-xl py-1 px-2 focus:bg-white focus:border-rose-500 transition-all print:bg-transparent print:border-none">
            </td>
            
            <td class="py-3 text-center">
                <input type="number" value="${tax}" min="0" max="100" oninput="calculateInvoiceTotals()" class="invoice-item-tax w-14 text-center font-semibold text-gray-500 focus:outline-none bg-slate-50/50 border border-gray-200/80 rounded-xl py-1 focus:bg-white focus:border-rose-500 transition-all print:bg-transparent print:border-none">
            </td>
            
            <td class="py-3 text-right font-black text-gray-800 pr-4 invoice-item-line-total-display tracking-tight">
                0.00
            </td>
            
            <td class="py-3 text-center no-print">
                <button onclick="removeInvoiceLineRow('${uniquelyGeneratedRowId}')" class="text-gray-300 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-all duration-150">
                    <i class="fa-solid fa-trash-can text-xs"></i>
                </button>
            </td>
        </tr>
    `;

  container.insertAdjacentHTML("beforeend", tableRowHTML);
  calculateInvoiceTotals();
}

// Handle layout restructuring node erasure
function removeInvoiceLineRow(rowElementID) {
  const targetedTargetRow = document.getElementById(rowElementID);
  if (targetedTargetRow) {
    targetedTargetRow.remove();
    calculateInvoiceTotals();
  }
}

// Master execution calculation module pipeline architecture logic
function calculateInvoiceTotals() {
  const tableContainerRows = document.querySelectorAll(
    "#invoice-rows-container tr",
  );

  let aggregateAccumulatedSubtotal = 0;
  let aggregateAccumulatedCalculatedTax = 0;

  // Line loop parsing algorithm validation checks
  tableContainerRows.forEach((row) => {
    const itemQuantityValue =
      parseFloat(row.querySelector(".invoice-item-qty").value) || 0;
    const itemRatePriceValue =
      parseFloat(row.querySelector(".invoice-item-rate").value) || 0;
    const itemTaxPercentageFactor =
      parseFloat(row.querySelector(".invoice-item-tax").value) || 0;

    // Mathematical scaling equation calculation routines
    const standardBaseLineRowTotal = itemQuantityValue * itemRatePriceValue;
    const rowComputedTaxValue =
      standardBaseLineRowTotal * (itemTaxPercentageFactor / 100);
    const aggregatedFinalLineTotalSumValue =
      standardBaseLineRowTotal + rowComputedTaxValue;

    // Updating individual structural visual elements cells
    row.querySelector(".invoice-item-line-total-display").innerText =
      aggregatedFinalLineTotalSumValue.toFixed(2);

    // Grand totals mapping storage accumulation metrics
    aggregateAccumulatedSubtotal += standardBaseLineRowTotal;
    aggregateAccumulatedCalculatedTax += rowComputedTaxValue;
  });

  // Discount calculations logic evaluation routing parameters
  const rawDiscountInputVal =
    parseFloat(document.getElementById("discount-input").value) || 0;
  const strategicDiscountTypeSelection =
    document.getElementById("discount-type").value;
  let netCalculatedDiscountDeductionSum = 0;

  if (strategicDiscountTypeSelection === "percent") {
    netCalculatedDiscountDeductionSum =
      aggregateAccumulatedSubtotal * (rawDiscountInputVal / 100);
  } else {
    netCalculatedDiscountDeductionSum = rawDiscountInputVal;
  }

  // Ledger summation mapping math configuration parameters
  const absoluteFinalGrandTotalOutputValue =
    aggregateAccumulatedSubtotal +
    aggregateAccumulatedCalculatedTax -
    netCalculatedDiscountDeductionSum;

  // High fidelity browser strings DOM writing injections configurations setup
  document.getElementById("summary-subtotal").innerText =
    aggregateAccumulatedSubtotal.toFixed(2);
  document.getElementById("summary-tax").innerText =
    aggregateAccumulatedCalculatedTax.toFixed(2);
  document.getElementById("summary-grand-total").innerText =
    absoluteFinalGrandTotalOutputValue.toFixed(2);

  // Synchronize print element visibility content text values labels representation map
  let printDiscountLabelNode = document.getElementById("print-discount-val");
  if (printDiscountLabelNode) {
    printDiscountLabelNode.innerText =
      strategicDiscountTypeSelection === "percent"
        ? `${rawDiscountInputVal}% (-${netCalculatedDiscountDeductionSum.toFixed(2)})`
        : netCalculatedDiscountDeductionSum.toFixed(2);
  }
}

// 🏢 TRIGGER LOGO UPLOAD & PREVIEW SYSTEM
function triggerLogoUpload() {
  document.getElementById("logo-uploader").click();
}

function previewBusinessLogo(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();

    reader.onload = function (e) {
      const logoImg = document.getElementById("logo-img");
      const placeholderText = document.getElementById("logo-placeholder-text");
      const hoverOverlay = document.getElementById("logo-hover-overlay");
      const container = document.getElementById("logo-preview-container");

      logoImg.src = e.target.result;
      logoImg.classList.remove("hidden");
      placeholderText.classList.add("hidden");
      hoverOverlay.classList.remove("hidden");

      container.classList.remove("border-dashed");
      container.classList.add("border-solid", "border-gray-100");
    };

    reader.readAsDataURL(file);
  }
}
