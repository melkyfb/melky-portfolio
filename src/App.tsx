import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import LanguageSwitcher from './components/LanguageSwitcher'
import Header from './components/Header'
import Experience from './components/Experience'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

const navItems = ['about', 'experience', 'education', 'certifications', 'contact'] as const

function App() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-white text-ink">
      {/* Static nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="text-sm font-semibold tracking-tight">MF</span>
          <div className="flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className="text-xs font-medium text-muted hover:text-ink transition-colors uppercase tracking-wider"
              >
                {t(`nav.${item}`)}
              </a>
            ))}
            <LanguageSwitcher />
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-24 pb-16">
        <Header />

        <motion.section
          id="about"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mt-20"
        >
          <h2 className="text-xs font-semibold text-muted uppercase tracking-[0.2em] mb-6">
            {t('about.title')}
          </h2>
          <p className="text-base leading-relaxed text-ink/80 max-w-3xl">
            {t('about.body')}
          </p>
        </motion.section>

        <Experience />
        <Education />
        <Certifications />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
