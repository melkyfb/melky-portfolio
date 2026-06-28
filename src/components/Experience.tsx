import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export default function Experience() {
  const { t } = useTranslation()
  const items = t('experience.items', { returnObjects: true }) as Array<{
    company: string
    role: string
    period: string
    highlights: string[]
  }>

  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="mt-20"
    >
      <h2 className="text-xs font-semibold text-muted uppercase tracking-[0.2em] mb-8">
        {t('experience.title')}
      </h2>

      <div className="space-y-10">
        {items.map((job, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="border-l-2 border-gray-200 pl-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
              <div>
                <h3 className="text-base font-semibold">{job.company}</h3>
                <p className="text-sm text-muted">{job.role}</p>
              </div>
              <span className="text-[11px] text-muted font-medium whitespace-nowrap">{job.period}</span>
            </div>
            <ul className="mt-2 space-y-1">
              {job.highlights.map((h, i) => (
                <li key={i} className="text-sm text-ink/70 leading-relaxed flex gap-2">
                  <span className="text-teal-600 mt-1.5 shrink-0">—</span>
                  {h}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
