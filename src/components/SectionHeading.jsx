import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={align === 'center' ? 'text-center max-w-2xl mx-auto mb-12' : 'mb-12'}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">{title}</h2>
      {description && <p className="mt-4 text-ink-dim text-base leading-relaxed">{description}</p>}
    </motion.div>
  )
}
