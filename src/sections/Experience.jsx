import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { experience } from '../data/profile'

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-base-surface/30">
      <div className="section-container">
        <SectionHeading eyebrow="Experience" title="Experience" />

        <div className="relative pl-8 border-l border-base-border space-y-10">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative"
            >
              <span className="absolute -left-[2.15rem] top-1.5 h-3 w-3 rounded-full bg-signal-cyan ring-4 ring-base-bg" />
              <p className="font-mono text-xs text-ink-faint mb-1">{exp.period}</p>
              <h3 className="font-display text-lg font-semibold text-ink">{exp.role}</h3>
              <p className="text-signal-cyan text-sm mb-3">{exp.org}</p>
              <ul className="space-y-1.5">
                {exp.points.map((p) => (
                  <li key={p} className="text-sm text-ink-dim leading-relaxed flex gap-2">
                    <span className="text-ink-faint">—</span>
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
