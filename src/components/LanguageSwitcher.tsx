import { languages } from "../i18n";
import type { Translation } from "../i18n";
import type { LanguageCode } from "../types/electrical";

type LanguageSwitcherProps = {
  language: LanguageCode;
  t: Translation;
  onLanguageChange: (language: LanguageCode) => void;
};

export function LanguageSwitcher({
  language,
  t,
  onLanguageChange,
}: LanguageSwitcherProps) {
  return (
    <div
      className="language-switcher flex rounded-full bg-app-card p-1 shadow-inset"
      aria-label="Language"
    >
      {languages.map((item) => {
        const isSelected = item === language;

        return (
          <button
            key={item}
            type="button"
            className={[
              "min-w-20 rounded-full px-4 py-2 text-sm font700 text-app-text transition sm:min-w-24 sm:text-base",
              isSelected
                ? "bg-app-raised shadow-clay-soft"
                : "text-app-muted hover:bg-[var(--surface-hover)]",
            ].join(" ")}
            aria-pressed={isSelected}
            onClick={() => onLanguageChange(item)}
          >
            {t.languageNames[item]}
          </button>
        );
      })}
    </div>
  );
}
