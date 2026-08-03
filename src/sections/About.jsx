import { motion } from 'framer-motion'
import { Server, Cloud, Database, Puzzle } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const highlights = [
  { icon: Server, title: 'Backend Engineering', desc: 'APIs, services, and system design.' },
  { icon: Cloud, title: 'Cloud & DevOps', desc: 'AWS, containers, and infrastructure automation.' },
  { icon: Database, title: 'Data Engineering', desc: 'Pipelines, streaming, and analysis.' },
  { icon: Puzzle, title: 'Problem Solving', desc: 'Breaking down systems into working parts.' },
]

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="section-container">
        <SectionHeading eyebrow="About" title="About Me" />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="text-ink-dim leading-relaxed space-y-4 text-[15px]"
          >
            <p>
              Rithikka A is a final-year Electronics and Communication Engineering student at Sri
              Shakthi Institute of Engineering and Technology, Coimbatore.
            </p>
            <p>
              Although her academic background is in ECE, she has built a strong, hands-on
              interest in software engineering — spanning backend development, cloud computing,
              data engineering, distributed systems, and DevOps.
            </p>
            <p>
              Her technical foundation includes Java, Spring Boot, Python, SQL, PostgreSQL, MySQL,
              AWS, Docker, Kubernetes, Kafka, Terraform, Git, and REST APIs, applied across a set
              of backend, cloud, and data projects.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="card-surface p-5 hover:border-signal-cyan/40 transition-colors"
              >
                <h.icon size={20} className="text-signal-cyan mb-3" />
                <h3 className="font-display font-semibold text-ink text-[15px]">{h.title}</h3>
                <p className="text-ink-faint text-sm mt-1.5">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
