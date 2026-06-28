import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export default function Education() {
  const { t } = useTranslation()
  const items = t('education.items', { returnObjects: true }) as Array<{
    institution: string
    degree: string
    period: string
  }>

  return (
    <motion.section
      id="education"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="mt-20"
    >
      <h2 className="text-xs font-semibold text-muted uppercase tracking-[0.2em] mb-6">
        {t('education.title')}
      </h2>

      <div className="space-y-6">
        {items.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-6 border-b border-gray-100 last:border-0 last:pb-0"
          >
            <div>
              <h3 className="text-sm font-semibold">{edu.institution}</h3>
              <p className="text-sm text-muted">{edu.degree}</p>
            </div>
            <span className="text-[11px] text-muted font-medium whitespace-nowrap">{edu.period}</span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
