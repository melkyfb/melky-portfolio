import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export default function Certifications() {
  const { t } = useTranslation()
  const items = t('certifications.items', { returnObjects: true }) as Array<{
    name: string
    issuer: string
    date: string
    url: string
  }>

  return (
    <motion.section
      id="certifications"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="mt-20"
    >
      <h2 className="text-xs font-semibold text-muted uppercase tracking-[0.2em] mb-6">
        {t('certifications.title')}
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((cert, idx) => (
          <motion.a
            key={idx}
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="block border border-gray-200 rounded-lg p-4 hover:border-teal-600/30 hover:shadow-sm transition-all group"
          >
            <h3 className="text-sm font-semibold group-hover:text-teal-600 transition-colors">
              {cert.name}
            </h3>
            <p className="text-xs text-muted mt-1">
              {cert.issuer} — {cert.date}
            </p>
          </motion.a>
        ))}
      </div>
    </motion.section>
  )
}
