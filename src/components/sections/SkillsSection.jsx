import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { skillCategories } from '../../data/portfolioData'

export default function SkillsSection() {
  const [activeId, setActiveId] = useState('all')
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const visibleCategories =
    activeId === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeId)

  return (
    <section id="skills" className="relative">
      <div className="section-container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="section-eyebrow">02 · Technical Stack</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="section-title">
              Production <span className="gradient-text">Capabilities</span>
            </h2>
            <p className="text-sm text-zinc-400 max-w-md">
              Structured across frontend, backend APIs, e-commerce payments & logistics, databases, security, and DevOps.
            </p>
          </div>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setActiveId('all')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
              activeId === 'all'
                ? 'bg-emerald-500 text-zinc-950 font-semibold'
                : 'bg-white/[0.03] text-zinc-400 border border-white/10 hover:text-white hover:border-emerald-500/35'
            }`}
          >
            All Domains ({skillCategories.length})
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveId(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                activeId === cat.id
                  ? 'bg-emerald-500 text-zinc-950 font-semibold'
                  : 'bg-white/[0.03] text-zinc-400 border border-white/10 hover:text-white hover:border-emerald-500/35'
              }`}
            >
              {cat.code} · {cat.category}
            </button>
          ))}
        </div>

        {/* Skills Matrix Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCategories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="card-glow p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs text-emerald-400">/{cat.code}</span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {cat.skills.length} skills
                  </span>
                </div>
                <h3 className="text-lg font-display font-bold text-white mb-2">
                  {cat.category}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-5">
                  {cat.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono text-zinc-200 bg-white/[0.04] border border-white/[0.08] hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
