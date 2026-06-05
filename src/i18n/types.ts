import type { FormulaErrorKey, LanguageCode, QuantityKey } from "../types/electrical";

export type QuantityCopy = {
  label: string;
  unit: string;
  inputLabel: string;
  resultLabel: string;
};

export type Translation = {
  header: {
    title: string;
    subtitle: string;
  };
  languageNames: Record<LanguageCode, string>;
  chart: {
    centerTop: string;
    centerBottom: string;
  };
  sections: {
    basicFormulas: string;
    howToUse: string;
  };
  quantities: Record<QuantityKey, QuantityCopy>;
  calculator: {
    title: string;
    promptTitle: string;
    promptBody: string;
    selectedFormula: string;
    enterKnownValues: string;
    calculate: string;
    result: string;
    substitution: string;
    clear: string;
    placeholder: string;
  };
  errors: Record<FormulaErrorKey, string>;
  howToUse: [string, string, string];
};
