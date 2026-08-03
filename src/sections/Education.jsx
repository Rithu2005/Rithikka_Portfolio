import { motion } from 'framer-motion'
import { GraduationCap, School, ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { education, areasOfInterest } from '../data/profile'

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="section-container">
        <SectionHeading eyebrow="Education" title="Education & Interests" />

        <div className="grid lg:grid-cols-2 gap-6">

          {/* College Education */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="card-surface p-7"
          >
            <div className="flex items-start gap-5">
              <div className="p-3 rounded-lg bg-signal-cyan/10 border border-signal-cyan/20">
                <GraduationCap size={22} className="text-signal-cyan" />
              </div>

              <div>
                <span className="font-mono text-xs text-signal-cyan uppercase tracking-wider">
                  Undergraduate
                </span>

                <h3 className="font-display text-lg font-semibold text-ink mt-2">
                  {education.degree}
                </h3>

                <p className="text-ink-dim text-sm mt-1">
                  {education.institution}
                </p>

                <p className="text-ink-dim text-sm">
                  {education.location}
                </p>

                <div className="flex flex-wrap items-center gap-3 mt-4">
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-base-surface2 border border-base-border text-signal-cyan">
                    {education.status}
                  </span>

                  {education.cgpa && (
                    <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-base-surface2 border border-base-border text-ink-dim">
                      CGPA: {education.cgpa}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>


          {/* School Education */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="card-surface p-7"
          >
            <div className="flex items-start gap-5">
              <div className="p-3 rounded-lg bg-signal-cyan/10 border border-signal-cyan/20">
                <School size={22} className="text-signal-cyan" />
              </div>

              <div>
                <span className="font-mono text-xs text-signal-cyan uppercase tracking-wider">
                  Higher Secondary
                </span>

                <h3 className="font-display text-lg font-semibold text-ink mt-2">
                  {education.school.level}
                </h3>

                <p className="text-ink-dim text-sm mt-1">
                  {education.school.institution}
                </p>

                <p className="text-ink-dim text-sm">
                  {education.school.location}
                </p>

                <div className="flex flex-wrap items-center gap-3 mt-4">
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-base-surface2 border border-base-border text-ink-dim">
                    {education.school.period}
                  </span>

                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-base-surface2 border border-base-border text-signal-cyan">
                    Marks: {education.school.marks}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>


        {/* Areas of Interest */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="card-surface p-7 mt-6"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2.5 rounded-lg bg-signal-cyan/10 border border-signal-cyan/20">
              <ArrowRight size={20} className="text-signal-cyan" />
            </div>

            <div>
              <span className="font-mono text-xs text-signal-cyan uppercase tracking-wider">
                Career Focus
              </span>

              <h3 className="font-display text-lg font-semibold text-ink mt-1">
                Areas of Interest
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {areasOfInterest.map((interest) => (
              <span
                key={interest}
                className="px-4 py-2 rounded-full bg-base-surface2 border border-base-border text-sm text-ink-dim hover:text-signal-cyan hover:border-signal-cyan/40 transition-all duration-300"
              >
                {interest}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}