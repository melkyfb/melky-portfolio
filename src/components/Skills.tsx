import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

export default function Skills() {
  const { t } = useTranslation()
  const items = t('skills.items', { returnObjects: true }) as string[]

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="mt-20"
    >
      <h2 className="text-xs font-semibold text-muted uppercase tracking-[0.2em] mb-6">
        {t('skills.title')}
      </h2>

      <div className="flex flex-wrap gap-2">
        {items.map((skill, idx) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: idx * 0.04 }}
            className="px-3 py-1.5 text-xs font-medium border border-gray-200 rounded-full text-muted hover:border-teal-600/30 hover:text-teal-600 transition-colors"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.section>
  )
}
