let currentHeightUnit = "cm";

function switchHeightUnit(unit) {
  currentHeightUnit = unit;

  const btnCm = document.getElementById("btn-cm");
  const btnFt = document.getElementById("btn-ft");
  const containerCm = document.getElementById("height-cm-container");
  const containerFt = document.getElementById("height-ft-container");

  if (unit === "cm") {
    // Premium Active CM Button Styling
    btnCm.className =
      "w-1/2 py-2.5 text-xs font-bold rounded-xl bg-white text-emerald-600 shadow-sm transition-all duration-300";
    btnFt.className =
      "w-1/2 py-2.5 text-xs font-bold rounded-xl text-gray-500 hover:text-gray-700 transition-all duration-300";
    containerCm.classList.remove("hidden");
    containerFt.classList.add("hidden");
  } else {
    // Premium Active Feet Button Styling
    btnFt.className =
      "w-1/2 py-2.5 text-xs font-bold rounded-xl bg-white text-emerald-600 shadow-sm transition-all duration-300";
    btnCm.className =
      "w-1/2 py-2.5 text-xs font-bold rounded-xl text-gray-500 hover:text-gray-700 transition-all duration-300";
    containerCm.classList.add("hidden");
    containerFt.classList.remove("hidden");
  }

  // Clear previous result display wrapper cleanly via style properties
  document.getElementById("bmi-result").style.display = "none";
}

function calculateBMI() {
  const weight = parseFloat(document.getElementById("bmi-weight").value);
  const resultDiv = document.getElementById("bmi-result");
  const scoreText = document.getElementById("text-bmi-score");
  const statusText = document.getElementById("text-bmi-status");

  if (isNaN(weight) || weight <= 0) {
    alert("Please enter a valid weight in KG! ⚖️");
    return;
  }

  let heightInMeters = 0;

  if (currentHeightUnit === "cm") {
    const heightCm = parseFloat(document.getElementById("bmi-height-cm").value);
    if (isNaN(heightCm) || heightCm <= 0) {
      alert("Please enter a valid height in Centimeters! 📏");
      return;
    }
    heightInMeters = heightCm / 100;
  } else {
    const feet =
      parseFloat(document.getElementById("bmi-height-ft").value) || 0;
    const inches =
      parseFloat(document.getElementById("bmi-height-in").value) || 0;

    if (feet <= 0 && inches <= 0) {
      alert("Please enter your height in Feet and Inches! 📏");
      return;
    }

    const totalInches = feet * 12 + inches;
    heightInMeters = totalInches * 0.0254;
  }

  // Calculate matching exact output string
  const bmi = weight / (heightInMeters * heightInMeters);
  scoreText.innerText = bmi.toFixed(1);

  // Clean layout fallback wrapper container styling assignment engine
  resultDiv.className =
    "mt-8 p-6 rounded-2xl border text-center transition-all duration-300";

  // Match logical branches and apply precise contextual theme colors
  if (bmi < 18.5) {
    statusText.innerText = "Underweight 🦴";
    resultDiv.classList.add("bg-blue-50/60", "border-blue-100");
    scoreText.className =
      "text-4xl font-black block tracking-tight mb-3 text-blue-700";
    statusText.className =
      "text-xs font-bold bg-white inline-block px-4 py-1.5 rounded-full border border-blue-200 text-blue-700 shadow-sm tracking-wide";
  } else if (bmi >= 18.5 && bmi < 24.9) {
    statusText.innerText = "Normal / Healthy Weight ✅";
    resultDiv.classList.add("bg-emerald-50/60", "border-emerald-100");
    scoreText.className =
      "text-4xl font-black block tracking-tight mb-3 text-emerald-700";
    statusText.className =
      "text-xs font-bold bg-white inline-block px-4 py-1.5 rounded-full border border-emerald-200 text-emerald-700 shadow-sm tracking-wide";
  } else if (bmi >= 25 && bmi < 29.9) {
    statusText.innerText = "Overweight 🍔";
    resultDiv.classList.add("bg-amber-50/60", "border-amber-100");
    scoreText.className =
      "text-4xl font-black block tracking-tight mb-3 text-amber-700";
    statusText.className =
      "text-xs font-bold bg-white inline-block px-4 py-1.5 rounded-full border border-amber-200 text-amber-700 shadow-sm tracking-wide";
  } else {
    statusText.innerText = "Obese ⚠️";
    resultDiv.classList.add("bg-rose-50/60", "border-rose-100");
    scoreText.className =
      "text-4xl font-black block tracking-tight mb-3 text-rose-700";
    statusText.className =
      "text-xs font-bold bg-white inline-block px-4 py-1.5 rounded-full border border-red-200 text-red-700 shadow-sm tracking-wide";
  }

  // Force output target state to structural block layout view
  resultDiv.style.display = "block";
}
