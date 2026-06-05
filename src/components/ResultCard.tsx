import type { CSSProperties } from "react";
import { quantityDefinitions } from "../domain/electricalFormulas";
import type { Translation } from "../i18n";
import type { CalculatorResult, LanguageCode } from "../types/electrical";

type ResultCardProps = {
  result: CalculatorResult | null;
  language: LanguageCode;
  t: Translation;
};

const localeByLanguage: Record<LanguageCode, string> = {
  en: "en-US",
  ja: "ja-JP",
  ro: "ro-RO",
};

const formatResult = (value: number, language: LanguageCode) =>
  new Intl.NumberFormat(localeByLanguage[language], {
    maximumFractionDigits: 6,
  }).format(value);

export function ResultCard({ result, language, t }: ResultCardProps) {
  if (!result) {
    return null;
  }

  if (!result.ok) {
    return (
      <div className="rounded-[24px] border border-quantity-power/30 bg-white/45 p-4 text-quantity-power shadow-inset">
        <p className="font800">{t.errors[result.errorKey]}</p>
      </div>
    );
  }

  const quantity = quantityDefinitions[result.resultKey];

  return (
    <div className="result-card" style={{ "--accent": quantity.color } as CSSProperties}>
      <div>
        <p className="text-sm font800 uppercase text-app-muted">{t.calculator.result}</p>
        <p className="mt-1 text-xl font800 text-app-text">
          {t.quantities[result.resultKey].resultLabel}
        </p>
      </div>

      <div className="result-value">
        <span>{formatResult(result.value, language)}</span>
        <small>{quantity.unitSymbol}</small>
      </div>

      <div className="mt-4 grid gap-2 text-sm text-app-muted sm:grid-cols-2">
        <p>
          <span className="font800 text-app-text">{t.calculator.selectedFormula}: </span>
          {result.formula.expression}
        </p>
        <p>
          <span className="font800 text-app-text">{t.calculator.substitution}: </span>
          {result.substitution}
        </p>
      </div>
    </div>
  );
}
