import type { Translation } from "../i18n";

type HowToUseProps = {
  t: Translation;
};

function BulbIcon() {
  return (
    <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 28 28" fill="none">
      <path
        d="M10 21h8M11 25h6M14 2v3M5.6 5.6l2.1 2.1M22.4 5.6l-2.1 2.1M2 14h3M23 14h3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.7"
      />
      <path
        d="M19.8 13.2c0 2.3-1.2 3.8-2.7 5-.7.6-1 1.3-1 2H12c0-.7-.3-1.4-1-2-1.5-1.2-2.7-2.7-2.7-5a5.5 5.5 0 0 1 11 0Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export function HowToUse({ t }: HowToUseProps) {
  return (
    <section className="clay-panel">
      <div className="mb-4 flex items-center gap-3 text-app-text">
        <BulbIcon />
        <h2 className="text-lg font800 uppercase">{t.sections.howToUse}</h2>
      </div>

      <ol className="space-y-3">
        {t.howToUse.map((step, index) => (
          <li key={step} className="flex items-start gap-3 text-app-text">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-app-text text-sm font800 text-app-card shadow-clay-soft">
              {index + 1}
            </span>
            <span className="pt-0.5 text-base leading-relaxed">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
