import { motion, AnimatePresence } from 'framer-motion'
import { X, Github, ExternalLink, ArrowDown, Lock } from 'lucide-react'
import { useEffect } from 'react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-start sm:items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} details`}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-2xl my-8 card-surface overflow-hidden"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-5 right-5 z-10 text-ink hover:text-signal-cyan focus-ring rounded-full p-1.5 bg-base-bg/60 backdrop-blur"
            >
              <X size={20} />
            </button>

            {project.image && (
              <div className="w-full aspect-[16/7] overflow-hidden bg-base-surface2">
                <img
                  src={project.image}
                  alt={`${project.name} — architecture illustration`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-7 sm:p-8">
            <p className="eyebrow mb-2">{project.tag}</p>
            <h3 className="font-display text-2xl font-semibold text-ink mb-4">{project.name}</h3>

            <p className="text-sm text-ink-dim leading-relaxed mb-5">{project.description}</p>

            <div className="mb-5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-ink-faint mb-2">Problem</h4>
              <p className="text-sm text-ink-dim leading-relaxed">{project.problem}</p>
            </div>

            <div className="mb-5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-ink-faint mb-2">Key Features</h4>
              <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5">
                {project.features.map((f) => (
                  <li key={f} className="text-sm text-ink-dim flex gap-2">
                    <span className="text-signal-cyan mt-1.5 h-1 w-1 rounded-full bg-signal-cyan shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-ink-faint mb-3">Architecture</h4>
              <div className="flex flex-col items-start gap-1">
                {project.architecture.map((step, i) => (
                  <div key={step} className="flex flex-col items-start">
                    <span className="font-mono text-xs px-3 py-1.5 rounded-md bg-base-surface2 border border-base-border text-ink">
                      {step}
                    </span>
                    {i < project.architecture.length - 1 && (
                      <ArrowDown size={14} className="text-ink-faint my-1 ml-3" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-base-surface2 text-ink-dim border border-base-border"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-5 border-t border-base-border">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-base-border px-4 py-2 text-sm text-ink hover:border-signal-cyan/50 hover:text-signal-cyan transition-colors"
                >
                  <Github size={16} /> View Code
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 rounded-lg border border-base-border px-4 py-2 text-sm text-ink-faint cursor-default"
                  title="Repository not yet public or linked"
                >
                  <Lock size={16} /> Repository pending
                </span>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-signal-cyan/10 border border-signal-cyan/30 px-4 py-2 text-sm text-signal-cyan hover:bg-signal-cyan/20 transition-colors"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
            </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
