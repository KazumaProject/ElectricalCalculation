import { formulaByKey } from "./electricalFormulas";
import type {
  CalculatorResult,
  FormulaDefinition,
  FormulaErrorKey,
  FormulaKey,
  QuantityKey,
  QuantityValueMap,
} from "../types/electrical";

const symbolByQuantity: Record<QuantityKey, string> = {
  power: "P",
  current: "I",
  voltage: "V",
  resistance: "R",
};

const formatNumber = (value: number) =>
  Number.isInteger(value)
    ? value.toString()
    : value.toLocaleString("en-US", {
        maximumFractionDigits: 6,
        useGrouping: false,
      });

const getInputValues = (
  formula: FormulaDefinition,
  values: QuantityValueMap,
): { ok: true; entries: Record<QuantityKey, number> } | { ok: false; errorKey: FormulaErrorKey } => {
  const entries = {} as Record<QuantityKey, number>;

  for (const key of formula.inputKeys) {
    const value = values[key];

    if (value === undefined) {
      return { ok: false, errorKey: "emptyValues" };
    }

    if (!Number.isFinite(value)) {
      return { ok: false, errorKey: "invalidNumber" };
    }

    entries[key] = value;
  }

  return { ok: true, entries };
};

const buildResult = (
  formula: FormulaDefinition,
  value: number,
  substitution: string,
): CalculatorResult => {
  if (!Number.isFinite(value) || Number.isNaN(value)) {
    return { ok: false, formula, errorKey: "invalidResult" };
  }

  return {
    ok: true,
    formula,
    resultKey: formula.target,
    value,
    substitution,
  };
};

const denominatorIsZero = (value: number) => Math.abs(value) < Number.EPSILON;

export const calculateFormula = (
  formulaKey: FormulaKey,
  values: QuantityValueMap,
): CalculatorResult => {
  const formula = formulaByKey[formulaKey];
  const inputValues = getInputValues(formula, values);

  if (!inputValues.ok) {
    return { ok: false, formula, errorKey: inputValues.errorKey };
  }

  const { power: p, current: i, voltage: v, resistance: r } = inputValues.entries;
  const n = formatNumber;

  switch (formula.key) {
    case "powerByVoltageCurrent":
      return buildResult(formula, v * i, `P = ${n(v)} × ${n(i)}`);
    case "powerByCurrentResistance":
      return buildResult(formula, i ** 2 * r, `P = ${n(i)}² × ${n(r)}`);
    case "powerByVoltageResistance":
      if (denominatorIsZero(r)) return { ok: false, formula, errorKey: "divisionByZero" };
      return buildResult(formula, v ** 2 / r, `P = ${n(v)}² / ${n(r)}`);
    case "currentByPowerVoltage":
      if (denominatorIsZero(v)) return { ok: false, formula, errorKey: "divisionByZero" };
      return buildResult(formula, p / v, `I = ${n(p)} / ${n(v)}`);
    case "currentByVoltageResistance":
      if (denominatorIsZero(r)) return { ok: false, formula, errorKey: "divisionByZero" };
      return buildResult(formula, v / r, `I = ${n(v)} / ${n(r)}`);
    case "currentByPowerResistance": {
      if (denominatorIsZero(r)) return { ok: false, formula, errorKey: "divisionByZero" };
      const radicand = p / r;
      if (radicand < 0) return { ok: false, formula, errorKey: "negativeSquareRoot" };
      return buildResult(formula, Math.sqrt(radicand), `I = √(${n(p)} / ${n(r)})`);
    }
    case "voltageByPowerCurrent":
      if (denominatorIsZero(i)) return { ok: false, formula, errorKey: "divisionByZero" };
      return buildResult(formula, p / i, `V = ${n(p)} / ${n(i)}`);
    case "voltageByCurrentResistance":
      return buildResult(formula, i * r, `V = ${n(i)} × ${n(r)}`);
    case "voltageByPowerResistance": {
      const radicand = p * r;
      if (radicand < 0) return { ok: false, formula, errorKey: "negativeSquareRoot" };
      return buildResult(formula, Math.sqrt(radicand), `V = √(${n(p)} × ${n(r)})`);
    }
    case "resistanceByVoltageCurrent":
      if (denominatorIsZero(i)) return { ok: false, formula, errorKey: "divisionByZero" };
      return buildResult(formula, v / i, `R = ${n(v)} / ${n(i)}`);
    case "resistanceByVoltagePower":
      if (denominatorIsZero(p)) return { ok: false, formula, errorKey: "divisionByZero" };
      return buildResult(formula, v ** 2 / p, `R = ${n(v)}² / ${n(p)}`);
    case "resistanceByPowerCurrent":
      if (denominatorIsZero(i)) return { ok: false, formula, errorKey: "divisionByZero" };
      return buildResult(formula, p / i ** 2, `R = ${n(p)} / ${n(i)}²`);
  }
};

export const getQuantitySymbol = (quantity: QuantityKey) => symbolByQuantity[quantity];
