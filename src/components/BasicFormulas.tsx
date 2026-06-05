import type { CSSProperties } from "react";
import { formulaByKey, quantityDefinitions } from "../domain/electricalFormulas";
import type { Translation } from "../i18n";
import type { FormulaKey } from "../types/electrical";

const basicFormulaKeys: FormulaKey[] = [
  "powerByVoltageCurrent",
  "currentByPowerVoltage",
  "voltageByCurrentResistance",
  "resistanceByVoltageCurrent",
];

type BasicFormulasProps = {
  selectedFormula: FormulaKey | null;
  t: Translation;
  onFormulaSelect: (formula: FormulaKey) => void;
};

function BookIcon() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 28 28" fill="none">
      <path
        d="M6 5.5h8.2c1.4 0 2.8.5 3.8 1.5v17c-1-.9-2.4-1.5-3.8-1.5H6V5.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M18 7c1-.9 2.4-1.5 3.8-1.5H24v17h-2.2c-1.4 0-2.8.5-3.8 1.5V7Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M9 9h4.5M9 13h4.5M21 9h1" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
    </svg>
  );
}

export function BasicFormulas({
  selectedFormula,
  t,
  onFormulaSelect,
}: BasicFormulasProps) {
  return (
    <section className="clay-panel">
      <div className="mb-4 flex items-center gap-3 text-app-text">
        <BookIcon />
        <h2 className="text-lg font800 uppercase">{t.sections.basicFormulas}</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {basicFormulaKeys.map((key) => {
          const formula = formulaByKey[key];
          const quantity = quantityDefinitions[formula.target];
          const isSelected = selectedFormula === key;

          return (
            <button
              key={formula.key}
              type="button"
              className={`basic-formula-card ${isSelected ? "is-selected" : ""}`}
              style={{ "--accent": quantity.color } as CSSProperties}
              onClick={() => onFormulaSelect(formula.key)}
            >
              <span className="basic-formula-expression">{formula.expression}</span>
              <span className="basic-formula-label">{t.quantities[formula.target].label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
