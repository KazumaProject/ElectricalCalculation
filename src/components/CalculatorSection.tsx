import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { calculateFormula } from "../domain/electricalCalculator";
import { formulaByKey, quantityDefinitions } from "../domain/electricalFormulas";
import type { Translation } from "../i18n";
import type {
  CalculatorResult,
  FormulaKey,
  LanguageCode,
  QuantityKey,
  QuantityValueMap,
} from "../types/electrical";
import { ResultCard } from "./ResultCard";

type CalculatorSectionProps = {
  selectedFormula: FormulaKey | null;
  language: LanguageCode;
  t: Translation;
};

const numberPattern = /^-?(?:\d+\.?\d*|\.\d*)?$/;

const parseInputValues = (
  inputKeys: QuantityKey[],
  inputValues: Partial<Record<QuantityKey, string>>,
): QuantityValueMap => {
  const values: QuantityValueMap = {};

  for (const key of inputKeys) {
    const value = inputValues[key]?.trim();

    if (!value || value === "-" || value === "." || value === "-.") {
      continue;
    }

    values[key] = Number(value);
  }

  return values;
};

export function CalculatorSection({
  selectedFormula,
  language,
  t,
}: CalculatorSectionProps) {
  const [inputValues, setInputValues] = useState<Partial<Record<QuantityKey, string>>>({});
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const formula = selectedFormula ? formulaByKey[selectedFormula] : null;

  useEffect(() => {
    setInputValues({});
    setResult(null);
  }, [selectedFormula]);

  if (!formula) {
    return (
      <section className="calculator-shell">
        <div>
          <h2 className="text-xl font900 text-app-text">{t.calculator.promptTitle}</h2>
          <p className="mt-1 text-app-muted">{t.calculator.promptBody}</p>
        </div>
      </section>
    );
  }

  const handleValueChange = (key: QuantityKey, value: string) => {
    if (!numberPattern.test(value)) {
      return;
    }

    setInputValues((current) => ({
      ...current,
      [key]: value,
    }));
    setResult(null);
  };

  const handleCalculate = () => {
    setResult(calculateFormula(formula.key, parseInputValues(formula.inputKeys, inputValues)));
  };

  const handleClear = () => {
    setInputValues({});
    setResult(null);
  };

  return (
    <section className="calculator-shell">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font800 uppercase text-app-muted">{t.calculator.title}</p>
          <h2 className="mt-1 text-2xl font900 text-app-text">{formula.expression}</h2>
        </div>
        <p className="text-sm text-app-muted">{t.calculator.enterKnownValues}</p>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {formula.inputKeys.map((key) => {
          const quantity = quantityDefinitions[key];

          return (
            <label key={key} className="input-clay-group">
              <span className="flex items-center justify-between gap-3">
                <span>{t.quantities[key].inputLabel}</span>
                <span className="text-app-muted">{t.quantities[key].unit}</span>
              </span>
              <input
                type="text"
                inputMode="decimal"
                className="clay-input"
                placeholder={t.calculator.placeholder}
                value={inputValues[key] ?? ""}
                style={{ "--accent": quantity.color } as CSSProperties}
                onChange={(event) => handleValueChange(key, event.target.value)}
              />
            </label>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button type="button" className="primary-clay-button" onClick={handleCalculate}>
          {t.calculator.calculate}
        </button>
        <button type="button" className="secondary-clay-button" onClick={handleClear}>
          {t.calculator.clear}
        </button>
      </div>

      <div className="mt-5">
        <ResultCard result={result} language={language} t={t} />
      </div>
    </section>
  );
}
