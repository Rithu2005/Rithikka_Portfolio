import { motion } from 'framer-motion'
import { Download, Eye, Code2, BarChart3 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { resumes } from '../data/profile'

const cards = [
  {
    ...resumes.software,
    icon: Code2,
    iconWrap: 'bg-signal-cyan/10 border-signal-cyan/20',
    iconColor: 'text-signal-cyan',
    cardHover: 'hover:border-signal-cyan/40',
  },
  {
    ...resumes.data,
    icon: BarChart3,
    iconWrap: 'bg-signal-violet/10 border-signal-violet/20',
    iconColor: 'text-signal-violet',
    cardHover: 'hover:border-signal-violet/40',
  },
]

export default function Resume() {
  return (
    <section id="resume" className="py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Resume"
          title="Two Resumes, Two Focus Areas"
          description="Pick the version that matches the role — software & cloud engineering, or data analysis."
        />

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl">
          {cards.map((r, i) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className={`card-surface p-7 flex flex-col ${r.cardHover} hover:shadow-glow transition-all`}
            >
              <div className={`p-3 rounded-lg border w-fit ${r.iconWrap}`}>
                <r.icon size={22} className={r.iconColor} />
              </div>
              <h3 className="font-display text-lg font-semibold text-ink mt-5">{r.label}</h3>
              <p className="text-ink-faint text-sm mt-2 leading-relaxed flex-1">{r.description}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={r.downloadUrl}
                  className="inline-flex items-center gap-2 rounded-lg bg-signal-cyan text-base-bg px-4 py-2.5 text-sm font-semibold hover:bg-signal-cyan/90 transition-colors focus-ring"
                >
                  <Download size={15} /> Download
                </a>
                <a
                  href={r.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-base-border px-4 py-2.5 text-sm font-medium text-ink hover:border-signal-cyan/50 hover:text-signal-cyan transition-colors focus-ring"
                >
                  <Eye size={15} /> View Resume
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
