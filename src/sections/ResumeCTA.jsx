import { motion } from 'framer-motion'
import { Download, Mail } from 'lucide-react'
import { links, resumes } from '../data/profile'

export default function ResumeCTA() {
  return (
    <section className="py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="card-surface p-10 sm:p-14 text-center bg-grid-fade"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
            Let's Build Something Meaningful.
          </h2>
          <p className="text-ink-dim mt-4 max-w-lg mx-auto leading-relaxed">
            I'm open to opportunities in software engineering, backend development, cloud
            engineering, and data engineering.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-signal-cyan text-base-bg px-5 py-3 text-sm font-semibold hover:bg-signal-cyan/90 transition-colors focus-ring"
            >
              GitHub
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-base-border px-5 py-3 text-sm font-semibold text-ink hover:border-signal-cyan/50 hover:text-signal-cyan transition-colors focus-ring"
            >
              LinkedIn
            </a>
            <a
              href={resumes.software.downloadUrl}
              className="inline-flex items-center gap-2 rounded-lg border border-base-border px-5 py-3 text-sm font-semibold text-ink hover:border-signal-cyan/50 hover:text-signal-cyan transition-colors focus-ring"
            >
              <Download size={16} /> Resume
            </a>
            {links.email && (
              <a
                href={`mailto:${links.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-base-border px-5 py-3 text-sm font-semibold text-ink hover:border-signal-cyan/50 hover:text-signal-cyan transition-colors focus-ring"
              >
                <Mail size={16} /> Email
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
