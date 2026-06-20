let currentActiveCategory = "length";

// Complete high fidelity conversion database structure
const conversionEngineMatrix = {
  length: {
    units: [
      "Millimeter (mm)",
      "Centimeter (cm)",
      "Meter (m)",
      "Kilometer (km)",
      "Inch (in)",
      "Feet (ft)",
      "Yard (yd)",
      "Mile (mi)",
      "Nautical Mile (NM)",
      "Mils (mil)",
    ],
    rates: {
      "Millimeter (mm)": 1000,
      "Centimeter (cm)": 100,
      "Meter (m)": 1,
      "Kilometer (km)": 0.001,
      "Inch (in)": 39.3701,
      "Feet (ft)": 3.28084,
      "Yard (yd)": 1.09361,
      "Mile (mi)": 0.000621371,
      "Nautical Mile (NM)": 0.000539957,
      "Mils (mil)": 39370.0787,
    },
  },
  area: {
    units: [
      "Sq. Centimeter (cm²)",
      "Sq. Feet (ft²)",
      "Sq. Inches (in²)",
      "Ares (a)",
      "Hectares (ha)",
      "Acres (ac)",
    ],
    rates: {
      "Sq. Centimeter (cm²)": 10000,
      "Sq. Feet (ft²)": 10.7639,
      "Sq. Inches (in²)": 1550.0031,
      "Ares (a)": 0.01,
      "Hectares (ha)": 0.0001,
      "Acres (ac)": 0.000247105,
    },
  },
  mass: {
    units: [
      "Gram (g)",
      "Kilogram (kg)",
      "Pound (lb)",
      "Ounce (oz)",
      "Metric Ton (t)",
      "UK Long Ton (t)",
      "US Short Ton (t)",
    ],
    rates: {
      "Gram (g)": 1000,
      "Kilogram (kg)": 1,
      "Pound (lb)": 2.20462,
      "Ounce (oz)": 35.274,
      "Metric Ton (t)": 0.001,
      "UK Long Ton (t)": 0.000984207,
      "US Short Ton (t)": 0.00110231,
    },
  },
  temperature: {
    units: ["Celsius (°C)", "Fahrenheit (°F)", "Kelvin (K)"],
  },
  data: {
    units: [
      "Bits (b)",
      "Bytes (B)",
      "Kilobytes (KB)",
      "Megabytes (MB)",
      "Gigabytes (GB)",
      "Terabytes (TB)",
    ],
    rates: {
      "Bits (b)": 8796093022208,
      "Bytes (B)": 1099511627776,
      "Kilobytes (KB)": 1073741824,
      "Megabytes (MB)": 1048576,
      "Gigabytes (GB)": 1024,
      "Terabytes (TB)": 1,
    },
  },
  speed: {
    units: [
      "Meters/Second (m/s)",
      "Km/Hour (km/h)",
      "Miles/Hour (mph)",
      "Knots (kt)",
    ],
    rates: {
      "Meters/Second (m/s)": 1,
      "Km/Hour (km/h)": 3.6,
      "Miles/Hour (mph)": 2.23694,
      "Knots (kt)": 1.94384,
    },
  },
};

function switchCategory(categoryKey) {
  currentActiveCategory = categoryKey;
  const allCategories = [
    "length",
    "area",
    "mass",
    "temperature",
    "data",
    "speed",
  ];
  allCategories.forEach((cat) => {
    const tabEl = document.getElementById(`tab-${cat}`);
    if (cat === categoryKey) {
      // Premium Active Category Tab Design Classes
      tabEl.className =
        "flex-none px-4 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 bg-rose-600 text-white shadow-sm shadow-rose-500/20";
    } else {
      // Premium Idle Category Tab Design Classes
      tabEl.className =
        "flex-none px-4 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 text-gray-500 hover:bg-gray-100";
    }
  });
  populateDropdownUnits();
}

function populateDropdownUnits() {
  const fromDropdown = document.getElementById("unit-from");
  const toDropdown = document.getElementById("unit-to");

  fromDropdown.innerHTML = "";
  toDropdown.innerHTML = "";

  const currentUnits = conversionEngineMatrix[currentActiveCategory].units;

  currentUnits.forEach((unit, idx) => {
    let optionFrom = new Option(unit, unit);
    let optionTo = new Option(unit, unit);

    fromDropdown.add(optionFrom);
    toDropdown.add(optionTo);

    if (idx === 1) optionTo.selected = true;
  });

  runConversion();
}

function runConversion() {
  const rawInput = parseFloat(document.getElementById("input-val").value);
  const fromUnit = document.getElementById("unit-from").value;
  const toUnit = document.getElementById("unit-to").value;
  const displayBox = document.getElementById("result-wrapper");
  const outputElement = document.getElementById("output-text");

  if (isNaN(rawInput)) {
    displayBox.classList.add("hidden");
    return;
  }

  let finalCalculationValue = 0;

  if (currentActiveCategory === "temperature") {
    let cBase = 0;
    if (fromUnit.includes("Celsius")) cBase = rawInput;
    else if (fromUnit.includes("Fahrenheit")) cBase = ((rawInput - 32) * 5) / 9;
    else if (
      currentActiveCategory === "temperature" &&
      fromUnit.includes("Kelvin")
    )
      cBase = rawInput - 273.15;

    if (toUnit.includes("Celsius")) finalCalculationValue = cBase;
    else if (toUnit.includes("Fahrenheit"))
      finalCalculationValue = (cBase * 9) / 5 + 32;
    else if (toUnit.includes("Kelvin")) finalCalculationValue = cBase + 273.15;
  } else {
    const metricScales = conversionEngineMatrix[currentActiveCategory].rates;
    const normalizedBaseValue = rawInput / metricScales[fromUnit];
    finalCalculationValue = normalizedBaseValue * metricScales[toUnit];
  }

  let formattedOutput = "";
  if (finalCalculationValue % 1 !== 0) {
    formattedOutput = finalCalculationValue.toFixed(4).replace(/\.?0+$/, "");
  } else {
    formattedOutput = finalCalculationValue;
  }

  // Inject premium responsive layout rendering tags into target result container node
  outputElement.innerHTML = `
    <span class="text-2xl md:text-3xl font-black text-rose-800 tracking-tight">${rawInput}</span> 
    <span class="text-rose-600/70 text-xs md:text-sm font-bold tracking-wide px-1.5 py-0.5 bg-rose-50/80 border border-rose-100 rounded-md mx-1">${fromUnit}</span>
    
    <span class="text-rose-400 font-light mx-2 text-xl md:text-2xl">=</span>
    
    <span class="text-2xl md:text-3xl font-black text-rose-800 tracking-tight">${formattedOutput}</span> 
    <span class="text-rose-600/70 text-xs md:text-sm font-bold tracking-wide px-1.5 py-0.5 bg-rose-50/80 border border-rose-100 rounded-md mx-1">${toUnit}</span>
  `;

  displayBox.classList.remove("hidden");
}

window.onload = () => {
  switchCategory("length");
};
