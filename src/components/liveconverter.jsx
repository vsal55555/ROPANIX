import { useState } from "react";
import { UNITS } from "../utils/conversions";

function LiveConverter() {
  // ✅ single source of truth
  const [sqm, setSqm] = useState(0);

  // Convert sqm → any unit
  const toUnit = (unit) => {
    if (sqm === 0) return "";
    return sqm / UNITS[unit].toFixed(4);
  };
  //parseFloat(value) tries to convert text into a number.
  //If conversion fails, JavaScript returns NaN.
  //isNaN(num) means:
  //“Is this value NOT a valid number?”
  // Handle user typing in ANY field
  //If user enters invalid input like "abc" or empty text
  //Set sqm back to 0.0
  //Stop the function using return
  //parseFloat("12.5") // 12.5
  //parseFloat("abc")  // NaN
  //parseFloat("")     // NaN
  const handleChange = (unit, value) => {
    if (value === "") {
      setSqm(0); //Is this value NOT a valid number?”
      return;
    }

    const num = value;
    if (isNaN(num)) return;
    setSqm(num * UNITS[unit]);
  };

  return (
    <div className="grid">
      {/* ROPANI SYSTEM */}
      <Field
        label="Ropani"
        value={toUnit("ropani")}
        onChange={(v) => handleChange("ropani", v)}
      />
      <Field
        label="Aana"
        value={toUnit("aana")}
        onChange={(v) => handleChange("aana", v)}
      />
      <Field
        label="Paisa"
        value={toUnit("paisa")}
        onChange={(v) => handleChange("paisa", v)}
      />
      <Field
        label="Daam"
        value={toUnit("daam")}
        onChange={(v) => handleChange("daam", v)}
      />

      {/* TERAI SYSTEM */}
      <Field
        label="Bigha"
        value={toUnit("bigha")}
        onChange={(v) => handleChange("bigha", v)}
      />
      <Field
        label="Kattha"
        value={toUnit("kattha")}
        onChange={(v) => handleChange("kattha", v)}
      />
      <Field
        label="Dhur"
        value={toUnit("dhur")}
        onChange={(v) => handleChange("dhur", v)}
      />

      {/* MODERN */}
      <Field
        label="Sq. Feet"
        value={toUnit("sqft")}
        onChange={(v) => handleChange("sqft", v)}
      />
      <Field
        label="Sq. Meter"
        value={sqm === 0 ? "" : sqm.toFixed(4)}
        onChange={(v) => handleChange("sqm", v)}
      />
    </div>
  );
}

// Reusable input field
function Field({ label, value, onChange }) {
  return (
    <div className="field">
      <label>{label.toUpperCase()}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default LiveConverter;
