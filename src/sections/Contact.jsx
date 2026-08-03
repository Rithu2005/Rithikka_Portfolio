import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Send } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { links } from '../data/profile'

// NOTE: This form is structured to be connected to a service such as
// Formspree or EmailJS, or a custom backend API. Replace handleSubmit
// with the relevant integration when available.
export default function Contact() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sent')
    // TODO: wire up to Formspree / EmailJS / backend API endpoint.
  }

  return (
    <section id="contact" className="py-24 bg-base-surface/30">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          description="Have an opportunity, project, or idea? I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4"
          >
            {links.email && (
              <a
                href={`mailto:${links.email}`}
                className="card-surface p-5 flex items-center gap-4 hover:border-signal-cyan/40 transition-colors"
              >
                <Mail size={19} className="text-signal-cyan" />
                <div>
                  <p className="text-sm font-medium text-ink">Email</p>
                  <p className="text-xs text-ink-faint">{links.email}</p>
                </div>
              </a>
            )}
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface p-5 flex items-center gap-4 hover:border-signal-cyan/40 transition-colors"
            >
              <Linkedin size={19} className="text-signal-cyan" />
              <div>
                <p className="text-sm font-medium text-ink">LinkedIn</p>
                <p className="text-xs text-ink-faint">Connect professionally</p>
              </div>
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface p-5 flex items-center gap-4 hover:border-signal-cyan/40 transition-colors"
            >
              <Github size={19} className="text-signal-cyan" />
              <div>
                <p className="text-sm font-medium text-ink">GitHub</p>
                <p className="text-xs text-ink-faint">View repositories</p>
              </div>
            </a>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="card-surface p-7 space-y-5"
          >
            <div>
              <label htmlFor="name" className="block text-sm text-ink-dim mb-2">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full rounded-lg bg-base-surface2 border border-base-border px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus-ring"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm text-ink-dim mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-lg bg-base-surface2 border border-base-border px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus-ring"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm text-ink-dim mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="w-full rounded-lg bg-base-surface2 border border-base-border px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus-ring resize-none"
                placeholder="What would you like to discuss?"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-signal-cyan text-base-bg px-5 py-3 text-sm font-semibold hover:bg-signal-cyan/90 transition-colors focus-ring"
            >
              <Send size={16} /> Send Message
            </button>
            {status === 'sent' && (
              <p className="text-xs text-signal-cyan text-center">
                This form isn't connected to a backend yet — reach out directly via email for now.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
