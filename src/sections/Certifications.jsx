import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { certifications } from '../data/certifications'

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-base-surface/30">
      <div className="section-container">
        <SectionHeading
          eyebrow="Certifications"
          title="Certifications"
          description="Listed as provided — LinkedIn doesn't allow automated verification, so credential links show only where a real one exists."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="card-surface p-5 hover:border-signal-cyan/40 transition-colors flex flex-col"
            >
              <Award size={20} className="text-signal-amber mb-3" />
              <h3 className="font-display text-sm font-semibold text-ink leading-snug">{cert.name}</h3>
              <p className="text-ink-faint text-xs mt-2">{cert.issuer}</p>
              <p className="font-mono text-[11px] text-ink-faint mt-1">{cert.year}</p>
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs text-signal-cyan hover:text-signal-cyan/80 transition-colors"
                >
                  View Credential <ExternalLink size={12} />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
