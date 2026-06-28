import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-100 py-8 mt-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
        <p>{t('footer.copyright', { year })}</p>
        <p className="text-[10px]">Built with React • Hosted on GitHub Pages</p>
      </div>
    </footer>
  )
}
