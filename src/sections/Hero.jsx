import { motion, useReducedMotion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowRight, Download } from 'lucide-react'
import { links, resumes } from '../data/profile'
import Avatar from '../components/Avatar'

// Floating badges placed around the portrait — kept sparse per design brief.
const floatingStack = [
  { label: 'Java', pos: 'top-[2%] left-[2%]', delay: 0 },
  { label: 'Spring Boot', pos: 'top-[10%] right-[0%]', delay: 0.4 },
  { label: 'AWS', pos: 'bottom-[26%] right-[-6%]', delay: 0.8 },
  { label: 'Python', pos: 'bottom-[2%] left-[10%]', delay: 1.2 },
  { label: 'Kafka', pos: 'top-[46%] left-[-8%]', delay: 1.6 },
  { label: 'Docker', pos: 'bottom-[8%] right-[6%]', delay: 2.0 },
]

export default function Hero() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="home" className="relative pt-36 pb-24 overflow-hidden bg-grid-fade">
      {/* signature signal-path: sine wave morphing into a digital/binary trace */}
      <svg
        className="absolute top-0 left-0 w-full h-24 opacity-40"
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M0,50 C50,10 100,90 150,50 C200,10 250,90 300,50 L340,50 L360,20 L380,80 L400,20 L420,80 L440,50 L1200,50"
          fill="none"
          stroke="#4DD8C0"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
      </svg>

      <div className="section-container relative grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-signal-cyan mb-4">Hi, I'm</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-ink leading-[1.08]">
            RITHIKKA.A
            <span className="block text-ink-dim text-xl sm:text-2xl lg:text-[1.7rem] mt-4 font-medium">
              Software Engineer
            </span>
            <span className="block text-ink-faint text-base sm:text-lg mt-1 font-mono">
              Cloud <span className="text-signal-violet">•</span> Backend{' '}
              <span className="text-signal-violet">•</span> Data Engineering
            </span>
          </h1>

          <p className="mt-7 text-ink-dim text-base sm:text-lg leading-relaxed max-w-xl">
            I build scalable backend systems, cloud-native applications, and data-driven solutions
            using Java, Spring Boot, Python, SQL, AWS, Kafka, Docker, and modern engineering tools.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-signal-cyan text-base-bg px-5 py-3 text-sm font-semibold hover:bg-signal-cyan/90 transition-colors focus-ring"
            >
              View Projects <ArrowRight size={16} />
            </a>
            <a
              href={resumes.software.viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-base-border px-5 py-3 text-sm font-semibold text-ink hover:border-signal-cyan/50 hover:text-signal-cyan transition-colors focus-ring"
            >
              <Download size={16} /> Download Resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-2 text-sm text-ink-dim hover:text-signal-cyan transition-colors focus-ring rounded"
            >
              <Github size={19} /> GitHub
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2 text-sm text-ink-dim hover:text-signal-cyan transition-colors focus-ring rounded"
            >
              <Linkedin size={19} /> LinkedIn
            </a>
            {links.email && (
              <a
                href={`mailto:${links.email}`}
                aria-label="Email"
                className="inline-flex items-center gap-2 text-sm text-ink-dim hover:text-signal-cyan transition-colors focus-ring rounded"
              >
                <Mail size={19} /> Email
              </a>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mx-auto w-[260px] h-[260px] sm:w-[300px] sm:h-[300px]"
        >
          {/* portrait */}
          <div className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-br from-signal-cyan/60 via-signal-violet/40 to-transparent shadow-glow">
            <Avatar className="w-full h-full rounded-full object-cover border-4 border-base-bg" />
          </div>

          {/* subtle floating tech badges */}
          {floatingStack.map((item) => (
            <motion.span
              key={item.label}
              className={`absolute ${item.pos} font-mono text-[11px] px-2.5 py-1.5 rounded-lg bg-base-surface/90 backdrop-blur border border-base-border text-ink-dim shadow-card`}
              animate={reduceMotion ? {} : { y: [0, -6, 0] }}
              transition={{ duration: 4, delay: item.delay, repeat: reduceMotion ? 0 : Infinity, ease: 'easeInOut' }}
            >
              {item.label}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
