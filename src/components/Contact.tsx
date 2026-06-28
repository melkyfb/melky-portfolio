import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export default function Contact() {
  const { t } = useTranslation()

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="mt-24 pt-8 border-t border-gray-100"
    >
      <h2 className="text-xs font-semibold text-muted uppercase tracking-[0.2em] mb-4">
        {t('contact.title')}
      </h2>
      <p className="text-sm text-muted mb-6">{t('contact.description')}</p>

      <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
        <a href="mailto:itsalem@gmx.de" className="font-medium hover:text-teal-600 transition-colors underline underline-offset-2">
          itsalem@gmx.de
        </a>
        <span className="text-muted">0176 3154 7936</span>
        <a
          href="https://linkedin.com/in/devsalem"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium hover:text-teal-600 transition-colors underline underline-offset-2"
        >
          {t('contact.linkedin')}
        </a>
        <a
          href="https://melkyfb.github.io"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium hover:text-teal-600 transition-colors underline underline-offset-2"
        >
          melkyfb.github.io
        </a>
      </div>
    </motion.section>
  )
}
