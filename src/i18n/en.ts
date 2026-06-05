import type { Translation } from "./types";

export const en: Translation = {
  header: {
    title: "OHM FORMULA",
    subtitle: "Electrical Calculator",
  },
  languageNames: {
    en: "EN",
    ja: "日本語",
    ro: "Română",
  },
  chart: {
    centerTop: "OHM",
    centerBottom: "FORMULA",
  },
  sections: {
    basicFormulas: "Basic Formulas",
    howToUse: "How to Use",
  },
  quantities: {
    power: {
      label: "Power",
      unit: "W (Watt)",
      inputLabel: "Power",
      resultLabel: "Power",
    },
    current: {
      label: "Current",
      unit: "A (Ampere)",
      inputLabel: "Current",
      resultLabel: "Current",
    },
    voltage: {
      label: "Voltage",
      unit: "V (Volt)",
      inputLabel: "Voltage",
      resultLabel: "Voltage",
    },
    resistance: {
      label: "Resistance",
      unit: "Ω (Ohm)",
      inputLabel: "Resistance",
      resultLabel: "Resistance",
    },
  },
  calculator: {
    title: "Calculator",
    promptTitle: "Choose a formula",
    promptBody: "Select one of the numbered formulas in the circle to start calculating.",
    selectedFormula: "Selected formula",
    enterKnownValues: "Enter the two known values",
    calculate: "Calculate",
    result: "Result",
    substitution: "Substitution",
    clear: "Clear",
    placeholder: "Enter value",
  },
  errors: {
    emptyValues: "Enter all required values before calculating.",
    invalidNumber: "Use valid numbers only.",
    divisionByZero: "This formula cannot divide by zero.",
    negativeSquareRoot: "This formula cannot take the square root of a negative value.",
    invalidResult: "The result is not a valid number.",
  },
  howToUse: [
    "Look at the formula you want to use",
    "Enter the two known values",
    "Calculate and get the result",
  ],
};
