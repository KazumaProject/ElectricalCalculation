import type { FormulaDefinition, FormulaKey, QuantityKey } from "../types/electrical";

export type QuantityDefinition = {
  key: QuantityKey;
  symbol: "P" | "I" | "V" | "R";
  color: string;
  unitSymbol: string;
};

export const quantityDefinitions: Record<QuantityKey, QuantityDefinition> = {
  power: {
    key: "power",
    symbol: "P",
    color: "#FF6B8A",
    unitSymbol: "W",
  },
  current: {
    key: "current",
    symbol: "I",
    color: "#5BA7FF",
    unitSymbol: "A",
  },
  voltage: {
    key: "voltage",
    symbol: "V",
    color: "#65C98A",
    unitSymbol: "V",
  },
  resistance: {
    key: "resistance",
    symbol: "R",
    color: "#F4A64D",
    unitSymbol: "Ω",
  },
};

export const formulaDefinitions: FormulaDefinition[] = [
  {
    key: "powerByVoltageCurrent",
    target: "power",
    expression: "P = V × I",
    inputKeys: ["voltage", "current"],
  },
  {
    key: "powerByCurrentResistance",
    target: "power",
    expression: "P = I² × R",
    inputKeys: ["current", "resistance"],
  },
  {
    key: "powerByVoltageResistance",
    target: "power",
    expression: "P = V² / R",
    inputKeys: ["voltage", "resistance"],
  },
  {
    key: "currentByPowerVoltage",
    target: "current",
    expression: "I = P / V",
    inputKeys: ["power", "voltage"],
  },
  {
    key: "currentByVoltageResistance",
    target: "current",
    expression: "I = V / R",
    inputKeys: ["voltage", "resistance"],
  },
  {
    key: "currentByPowerResistance",
    target: "current",
    expression: "I = √(P / R)",
    inputKeys: ["power", "resistance"],
  },
  {
    key: "voltageByPowerCurrent",
    target: "voltage",
    expression: "V = P / I",
    inputKeys: ["power", "current"],
  },
  {
    key: "voltageByCurrentResistance",
    target: "voltage",
    expression: "V = I × R",
    inputKeys: ["current", "resistance"],
  },
  {
    key: "voltageByPowerResistance",
    target: "voltage",
    expression: "V = √(P × R)",
    inputKeys: ["power", "resistance"],
  },
  {
    key: "resistanceByVoltageCurrent",
    target: "resistance",
    expression: "R = V / I",
    inputKeys: ["voltage", "current"],
  },
  {
    key: "resistanceByVoltagePower",
    target: "resistance",
    expression: "R = V² / P",
    inputKeys: ["voltage", "power"],
  },
  {
    key: "resistanceByPowerCurrent",
    target: "resistance",
    expression: "R = P / I²",
    inputKeys: ["power", "current"],
  },
];

export const formulasByTarget = formulaDefinitions.reduce<Record<QuantityKey, FormulaDefinition[]>>(
  (groups, formula) => {
    groups[formula.target].push(formula);
    return groups;
  },
  {
    power: [],
    current: [],
    voltage: [],
    resistance: [],
  },
);

export const formulaByKey = formulaDefinitions.reduce<Record<FormulaKey, FormulaDefinition>>(
  (map, formula) => {
    map[formula.key] = formula;
    return map;
  },
  {} as Record<FormulaKey, FormulaDefinition>,
);
