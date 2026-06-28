import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export default function Header() {
  const { t } = useTranslation()

  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12"
    >
      {/* Photo */}
      <div className="shrink-0">
        <img
          src="/images/profile.png"
          alt="Melky Fernandes"
          className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover grayscale border-2 border-gray-200"
        />
      </div>

      {/* Info */}
      <div className="text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          Melky Fernandes
        </h1>
        <p className="text-sm text-muted font-medium mt-2 tracking-wide">
          {t('hero.title')}
        </p>
        <div className="flex flex-col md:flex-row md:flex-wrap gap-x-6 gap-y-1 mt-4 text-xs text-muted">
          <a href="mailto:itsalem@gmx.de" className="hover:text-ink transition-colors underline underline-offset-2">
            itsalem@gmx.de
          </a>
          <span>{t('hero.phone')}</span>
          <span>{t('hero.location')}</span>
          <a
            href="https://linkedin.com/in/devsalem"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors underline underline-offset-2"
          >
            linkedin.com/in/devsalem
          </a>
        </div>
      </div>
    </motion.header>
  )
}
