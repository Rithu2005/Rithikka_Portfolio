import { motion } from 'framer-motion'
import { Github, ExternalLink, ArrowUpRight, Lock } from 'lucide-react'

export default function ProjectCard({ project, onOpen }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -4 }}
      className="card-surface group flex flex-col overflow-hidden hover:border-signal-cyan/40 hover:shadow-glow transition-all duration-300"
    >
      {project.image && (
        <button
          onClick={() => onOpen(project)}
          aria-label={`Open ${project.name} details`}
          className="relative block w-full aspect-[16/9] overflow-hidden bg-base-surface2 focus-ring"
        >
          <img
            src={project.image}
            alt={`${project.name} — architecture illustration`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base-surface/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        </button>
      )}

      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">{project.tag}</p>
            <h3 className="font-display text-xl font-semibold text-ink">{project.name}</h3>
          </div>
          <button
            onClick={() => onOpen(project)}
            aria-label={`View details for ${project.name}`}
            className="focus-ring rounded-full p-2 border border-base-border text-ink-dim group-hover:text-signal-cyan group-hover:border-signal-cyan/40 transition-colors shrink-0"
          >
            <ArrowUpRight size={16} />
          </button>
        </div>

        <p className="mt-4 text-sm text-ink-dim leading-relaxed">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.slice(0, 5).map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-base-surface2 text-ink-dim border border-base-border"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="font-mono text-[11px] px-2.5 py-1 text-ink-faint">+{project.tech.length - 5}</span>
          )}
        </div>

        <div className="mt-6 pt-5 border-t border-base-border flex items-center gap-4">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-ink-dim hover:text-signal-cyan transition-colors focus-ring rounded"
            >
              <Github size={16} /> Code
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 text-sm text-ink-faint cursor-default"
              title="Repository not yet public or linked"
            >
              <Lock size={14} /> Repo pending
            </span>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-ink-dim hover:text-signal-cyan transition-colors focus-ring rounded"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
