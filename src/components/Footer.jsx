import { Github, Linkedin, Mail } from 'lucide-react'
import { links } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-base-border">
      <div className="section-container py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-display font-semibold text-ink">RITHIKKA A</p>
          <p className="text-sm text-ink-faint mt-1">Software Engineer | Cloud &amp; Data Engineering</p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-ink-dim hover:text-signal-cyan transition-colors focus-ring rounded"
          >
            <Github size={18} />
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-ink-dim hover:text-signal-cyan transition-colors focus-ring rounded"
          >
            <Linkedin size={18} />
          </a>
          {links.email && (
            <a
              href={`mailto:${links.email}`}
              aria-label="Email"
              className="text-ink-dim hover:text-signal-cyan transition-colors focus-ring rounded"
            >
              <Mail size={18} />
            </a>
          )}
        </div>
      </div>
      <div className="section-container pb-8">
        <p className="text-xs text-ink-faint">© 2026 Rithikka A. Built with React.</p>
      </div>
    </footer>
  )
}
