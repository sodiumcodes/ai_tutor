// Lets the learner choose the tutor's language. A change starts a new run.
import { LANGUAGE_CODES, LANGUAGES, type Language } from "@/shared/languages";

export function LanguagePicker({ language, onChange }: { language: Language; onChange: (language: Language) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <label htmlFor="language" className="label">
        Tutor language
      </label>
      <select
        id="language"
        value={language}
        onChange={(event) => onChange(event.target.value as Language)}
        className="min-h-11 rounded-full border border-ink/30 bg-white px-4 text-sm"
      >
        {LANGUAGE_CODES.map((code) => (
          <option key={code} value={code}>
            {LANGUAGES[code].name}
          </option>
        ))}
      </select>
      <span className="label">Changing it starts a new run</span>
    </div>
  );
}
