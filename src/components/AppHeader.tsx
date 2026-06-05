import { LanguageSwitcher } from "./LanguageSwitcher";
import type { Translation } from "../i18n";
import type { LanguageCode } from "../types/electrical";

type AppHeaderProps = {
  language: LanguageCode;
  t: Translation;
  onLanguageChange: (language: LanguageCode) => void;
};

function LightningIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-8 w-8"
      viewBox="0 0 36 36"
      fill="none"
    >
      <path
        d="M20.9 3.8 8.9 20.2h9.2l-2.9 12 12.1-17.1h-9.1l2.7-11.3Z"
        fill="#FF6B8A"
        stroke="#D95670"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function AppHeader({ language, t, onLanguageChange }: AppHeaderProps) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-4">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-white/80 bg-app-raised shadow-clay-soft">
          <LightningIcon />
        </div>
        <div>
          <h1 className="text-3xl font900 leading-tight text-app-text sm:text-4xl">
            {t.header.title}
          </h1>
          <p className="mt-1 text-lg text-app-muted sm:text-xl">{t.header.subtitle}</p>
        </div>
      </div>

      <LanguageSwitcher
        language={language}
        t={t}
        onLanguageChange={onLanguageChange}
      />
    </header>
  );
}
