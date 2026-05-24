
// Conversion constants (BASE UNIT: Square Meter)
const CONVERSION = {
  ropani: 508.737,        // 1 Ropani = 508.737 sqm
  aana: 31.796,           // 1 Aana = 31.796 sqm
  paisa: 7.949,           // 1 Paisa = 7.949 sqm
  daam: 1.987,            // 1 Daam = 1.987 sqm

  bigha: 6772.63,         // 1 Bigha = 6772.63 sqm
  kattha: 338.63,         // 1 Kattha = 338.63 sqm
  dhur: 16.93,            // 1 Dhur = 16.93 sqm

  sqft: 0.092903,         // 1 Sqft = 0.092903 sqm
  sqm: 1,                 // Base
  acre: 4046.86           // 1 Acre = 4046.86 sqm
};

// DOM elements
const valueInput = document.getElementById("value");
const unitSelect = document.getElementById("unit");
const convertBtn = document.querySelector(".btn");

// Result spans
//const results = {
//  ropani: document.querySelector("strong:contains('Ropani')")?.nextElementSibling,
//};

// Helper: update result safely
//function updateResult(label, value) {
 // const element = document.querySelector(`[data-result="${label}"]`);
 // if (element) {
 //   element.textContent = value.toFixed(4);
//  }
//}

// Convert function (CORE LOGIC)
function convertLandArea() {
  const value = parseFloat(valueInput.value);
  const unit = unitSelect.value;

  // Validation
  if (isNaN(value) || value <= 0 || !CONVERSION[unit]) {
    alert("Please enter a valid value and unit");
    return;
  }

  // Convert input to square meters
  const sqmValue = value * CONVERSION[unit];

  // Calculate all units
  const output = {
    ropani: sqmValue / CONVERSION.ropani,
    aana: sqmValue / CONVERSION.aana,
    paisa: sqmValue / CONVERSION.paisa,
    daam: sqmValue / CONVERSION.daam,

    bigha: sqmValue / CONVERSION.bigha,
    kattha: sqmValue / CONVERSION.kattha,
    dhur: sqmValue / CONVERSION.dhur,

    sqft: sqmValue / CONVERSION.sqft,
    sqm: sqmValue,
    acre: sqmValue / CONVERSION.acre
  };

  // Update UI
  document.querySelectorAll(".result-grid span").forEach((span, index) => {
    const keys = Object.keys(output);
    span.textContent = output[keys[index]].toFixed(4);
  });
}

// Event listener
convertBtn.addEventListener("click", convertLandArea);