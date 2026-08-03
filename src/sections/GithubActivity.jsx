import { motion } from 'framer-motion'
import { Github, Code2, ArrowUpRight, Star } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { links } from '../data/profile'
import { verifiedRepos } from '../data/repos'

const profileCards = [
  {
    icon: Github,
    title: 'GitHub Profile',
    desc: '38 repositories, commits, and ongoing work.',
    href: links.github,
  },
  {
    icon: Code2,
    title: 'LeetCode',
    desc: 'Problem-solving and data structures practice.',
    href: links.leetcode,
  },
]

export default function GithubActivity() {
  return (
    <section className="py-24">
      <div className="section-container">
        <SectionHeading eyebrow="Activity" title="Engineering Activity" />

        <div className="grid sm:grid-cols-2 gap-5 max-w-2xl mb-14">
          {profileCards.map((c, i) => (
            <motion.a
              key={c.title}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card-surface p-6 flex items-start justify-between hover:border-signal-cyan/40 transition-colors group"
            >
              <div>
                <c.icon size={20} className="text-signal-cyan mb-3" />
                <h3 className="font-display font-semibold text-ink text-[15px]">{c.title}</h3>
                <p className="text-ink-faint text-sm mt-1.5">{c.desc}</p>
              </div>
              <ArrowUpRight
                size={16}
                className="text-ink-faint group-hover:text-signal-cyan transition-colors mt-1"
              />
            </motion.a>
          ))}
        </div>

        <h3 className="eyebrow mb-6">Verified Repositories</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {verifiedRepos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="card-surface p-5 flex flex-col hover:border-signal-cyan/40 transition-colors group"
            >
              <div className="flex items-start justify-between">
                <h4 className="font-mono text-sm text-ink group-hover:text-signal-cyan transition-colors break-all">
                  {repo.name}
                </h4>
                <ArrowUpRight size={14} className="text-ink-faint shrink-0 mt-1" />
              </div>
              <p className="text-ink-faint text-xs mt-2 leading-relaxed flex-1">{repo.description}</p>
              <div className="flex items-center gap-3 mt-4 text-xs text-ink-faint">
                {repo.language && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-signal-cyan" />
                    {repo.language}
                  </span>
                )}
                {repo.stars > 0 && (
                  <span className="inline-flex items-center gap-1">
                    <Star size={12} /> {repo.stars}
                  </span>
                )}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
