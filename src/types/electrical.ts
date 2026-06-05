export type QuantityKey = "power" | "current" | "voltage" | "resistance";

export type ThemeMode = "light" | "dark";

export type FormulaKey =
  | "powerByVoltageCurrent"
  | "powerByCurrentResistance"
  | "powerByVoltageResistance"
  | "currentByPowerVoltage"
  | "currentByVoltageResistance"
  | "currentByPowerResistance"
  | "voltageByPowerCurrent"
  | "voltageByCurrentResistance"
  | "voltageByPowerResistance"
  | "resistanceByVoltageCurrent"
  | "resistanceByVoltagePower"
  | "resistanceByPowerCurrent";

export type FormulaDefinition = {
  key: FormulaKey;
  target: QuantityKey;
  expression: string;
  inputKeys: QuantityKey[];
};

export type FormulaErrorKey =
  | "emptyValues"
  | "invalidNumber"
  | "divisionByZero"
  | "negativeSquareRoot"
  | "invalidResult";

export type QuantityValueMap = Partial<Record<QuantityKey, number>>;

export type CalculatorResult =
  | {
      ok: true;
      formula: FormulaDefinition;
      resultKey: QuantityKey;
      value: number;
      substitution: string;
    }
  | {
      ok: false;
      formula: FormulaDefinition;
      errorKey: FormulaErrorKey;
    };

export type LanguageCode = "en" | "ja" | "ro";
