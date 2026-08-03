import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { skillCategories, journey, currentlyExploring } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-base-surface/30">
      <div className="section-container">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Skills"
          description="Organized by the kind of engineering problem each toolset solves."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="card-surface p-6 hover:border-signal-cyan/40 hover:-translate-y-0.5 transition-all"
            >
              <h3 className="font-display font-semibold text-ink mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[12px] px-2.5 py-1 rounded-md bg-base-surface2 text-ink-dim border border-base-border"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Engineering journey */}
        <div className="mt-20">
          <h3 className="eyebrow mb-6">Engineering Journey</h3>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-2 flex-wrap">
            {journey.map((step, i) => (
              <div key={step} className="flex sm:flex-col items-center gap-3 sm:gap-2">
                <span className="font-mono text-xs sm:text-sm px-3.5 py-2 rounded-lg bg-base-surface2 border border-base-border text-ink whitespace-nowrap">
                  {step}
                </span>
                {i < journey.length - 1 && (
                  <ArrowDown size={16} className="text-signal-cyan/60 -rotate-90 sm:rotate-0" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Currently exploring */}
        <div className="mt-16">
          <h3 className="eyebrow mb-6">Currently Exploring</h3>
          <div className="flex flex-wrap gap-3">
            {currentlyExploring.map((item, i) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="text-sm px-4 py-2 rounded-lg border border-signal-violet/30 bg-signal-violet/5 text-ink-dim hover:border-signal-violet/60 hover:text-ink transition-colors"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
