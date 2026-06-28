import { useTranslation } from 'react-i18next'

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'pt', label: 'PT' },
    { code: 'de', label: 'DE' },
  ]

  return (
    <div className="flex gap-1.5">
      {languages.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => i18n.changeLanguage(code)}
          className={`text-[11px] font-semibold px-2 py-0.5 rounded transition-colors uppercase tracking-wider ${
            i18n.language.startsWith(code)
              ? 'bg-ink text-white'
              : 'text-muted hover:text-ink'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
