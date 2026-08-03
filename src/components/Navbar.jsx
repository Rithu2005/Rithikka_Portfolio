import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { links, resumes } from '../data/profile'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-base-bg/80 backdrop-blur-md border-b border-base-border' : 'bg-transparent'
      }`}
    >
      <nav className="section-container flex items-center justify-between h-16">
        <a href="#home" className="font-display font-semibold tracking-wide text-ink focus-ring rounded">
          RITHIKKA A
        </a>

        <ul className="hidden lg:flex items-center gap-7 font-body text-sm text-ink-dim">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="hover:text-signal-cyan transition-colors focus-ring rounded">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={resumes.software.downloadUrl}
          className="hidden lg:inline-flex items-center gap-2 rounded-lg border border-base-border bg-base-surface px-4 py-2 text-sm font-medium text-ink hover:border-signal-cyan/50 hover:text-signal-cyan transition-colors focus-ring"
        >
          <Download size={15} />
          Resume
        </a>

        <button
          aria-label="Toggle menu"
          className="lg:hidden text-ink focus-ring rounded"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-base-bg/95 backdrop-blur-md border-b border-base-border"
          >
            <ul className="section-container flex flex-col py-4 gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-2.5 text-ink-dim hover:text-signal-cyan transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={resumes.software.downloadUrl}
                  className="inline-flex items-center gap-2 rounded-lg border border-base-border px-4 py-2 text-sm font-medium text-ink"
                >
                  <Download size={15} />
                  Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
