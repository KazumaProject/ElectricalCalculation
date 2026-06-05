import { useEffect, useMemo, useState } from "react";
import { AppHeader } from "./components/AppHeader";
import { BasicFormulas } from "./components/BasicFormulas";
import { CalculatorSection } from "./components/CalculatorSection";
import { HowToUse } from "./components/HowToUse";
import { OhmFormulaCircle } from "./components/OhmFormulaCircle";
import { formulaByKey } from "./domain/electricalFormulas";
import {
  getStoredLanguage,
  LANGUAGE_STORAGE_KEY,
  translations,
} from "./i18n";
import { applyTheme, getInitialTheme, getNextTheme, THEME_STORAGE_KEY } from "./theme";
import type {
  FormulaKey,
  LanguageCode,
  QuantityKey,
  ThemeMode,
} from "./types/electrical";

function App() {
  const [language, setLanguage] = useState<LanguageCode>(() => getStoredLanguage());
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const [selectedQuantity, setSelectedQuantity] = useState<QuantityKey | null>(null);
  const [selectedFormula, setSelectedFormula] = useState<FormulaKey | null>(null);

  const t = useMemo(() => translations[language], [language]);

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }, [language]);

  useEffect(() => {
    applyTheme(theme);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Theme still applies even if storage is unavailable.
    }
  }, [theme]);

  const handleFormulaSelect = (formulaKey: FormulaKey) => {
    const formula = formulaByKey[formulaKey];
    setSelectedFormula(formulaKey);
    setSelectedQuantity(formula.target);
  };

  const handleThemeToggle = () => {
    setTheme((currentTheme) => getNextTheme(currentTheme));
  };

  return (
    <div className="min-h-screen bg-app-background px-3 py-4 text-app-text sm:px-5 lg:px-8">
      <main className="app-frame mx-auto flex w-full max-w-[1240px] flex-col gap-5 rounded-[32px] bg-app-card p-4 shadow-clay sm:rounded-[38px] sm:p-7">
        <AppHeader
          language={language}
          theme={theme}
          t={t}
          onLanguageChange={setLanguage}
          onThemeToggle={handleThemeToggle}
        />

        <section className="flex flex-col items-center gap-5">
          <OhmFormulaCircle
            selectedFormula={selectedFormula}
            selectedQuantity={selectedQuantity}
            t={t}
            onFormulaSelect={handleFormulaSelect}
            onQuantitySelect={setSelectedQuantity}
          />

          <CalculatorSection
            language={language}
            selectedFormula={selectedFormula}
            t={t}
          />
        </section>

        <section className="grid gap-5 lg:grid-cols-[1fr_0.58fr]">
          <BasicFormulas
            selectedFormula={selectedFormula}
            t={t}
            onFormulaSelect={handleFormulaSelect}
          />
          <HowToUse t={t} />
        </section>
      </main>
    </div>
  );
}

export default App;
