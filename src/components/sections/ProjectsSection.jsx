import { useState, useEffect } from 'react'
import { useInView } from 'react-intersection-observer'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ExternalLink,
  Github,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Layers,
  ArrowUpRight,
} from 'lucide-react'
import { api } from '../../lib/api'
import { projects as fallbackProjects, socialLinks } from '../../data/portfolioData'

function resolveProjectImage(project, index) {
  if (project.image && project.image.trim()) return project.image
  const title = (project.title || '').toLowerCase()
  const matched = fallbackProjects.find((fp) => {
    const firstWord = fp.title.split(' ')[0].toLowerCase()
    return title.includes(firstWord)
  })
  return matched?.image || fallbackProjects[index % fallbackProjects.length]?.image || ''
}

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)
  const [imgError, setImgError] = useState(false)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 })

  const resolvedImage = resolveProjectImage(project, index)
  const hasValidImage = Boolean(resolvedImage && !imgError)

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className="card-glow flex flex-col overflow-hidden group"
    >
      {/* Visual Header: Real Screenshot or Architectural Schematic */}
      <div className="relative h-52 sm:h-56 overflow-hidden bg-dark-800 border-b border-white/[0.06] flex-shrink-0">
        {hasValidImage ? (
          <>
            <img
              src={resolvedImage}
              alt={project.title}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              onError={() => setImgError(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/20 to-transparent" />
          </>
        ) : (
          <div className="w-full h-full relative flex flex-col justify-between p-5 bg-architectural-grid">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background:
                  index % 2 === 0
                    ? 'radial-gradient(circle at 80% 20%, rgba(16,185,129,0.28), transparent 60%)'
                    : 'radial-gradient(circle at 20% 80%, rgba(245,158,11,0.22), transparent 60%)',
              }}
            />
            <div className="relative flex items-center justify-between">
              <span className="font-mono text-[11px] text-emerald-400">
                CASE_STUDY // 0{index + 1}
              </span>
              <Layers size={16} className="text-zinc-500" />
            </div>
            <div className="relative">
              <p className="font-mono text-[11px] text-zinc-500 uppercase tracking-wider mb-1">
                Production Architecture
              </p>
              <p className="font-display font-bold text-lg sm:text-xl text-white/90 line-clamp-2">
                {project.title}
              </p>
            </div>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-dark-950/85 border border-white/10 text-emerald-300 backdrop-blur-md">
            {project.category || 'Full Stack'}
          </span>
          {project.featured && (
            <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase tracking-wider bg-amber-500/15 border border-amber-400/30 text-amber-300 backdrop-blur-md">
              Featured
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1 gap-4">
        <div>
          <h3 className="text-xl font-display font-bold text-white group-hover:text-emerald-300 transition-colors leading-snug mb-2">
            {project.title}
          </h3>
          <p className="text-zinc-400 text-sm leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Problem Solved Callout */}
        {project.problemSolved && (
          <div className="p-3.5 rounded-xl bg-emerald-500/[0.06] border border-emerald-500/20">
            <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 mb-1">
              Problem Solved
            </p>
            <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
              {project.problemSolved}
            </p>
          </div>
        )}

        {/* Tech Stack Tags */}
        {Array.isArray(project.tags) && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="tag text-[11px]">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Key Highlights Toggle */}
        {Array.isArray(project.highlights) && project.highlights.length > 0 && (
          <div>
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
            >
              {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              {expanded ? 'Hide engineering details' : `View ${project.highlights.length} engineering highlights`}
            </button>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <ul className="mt-3 space-y-2 pt-3 border-t border-white/[0.06]">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        <CheckCircle2 size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Footer Links */}
        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/[0.07]">
          {project.liveLink ? (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-950 bg-emerald-400 hover:bg-emerald-300 transition-colors"
            >
              <ExternalLink size={13} />
              Live Demo
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-zinc-500 bg-white/[0.03] border border-white/[0.06]">
              Private / Demo on Request
            </span>
          )}

          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-white bg-white/[0.03] border border-white/10 hover:border-emerald-500/40 transition-all ml-auto"
            >
              <Github size={14} />
              GitHub
              <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function ProjectsSection() {
  const [projectsList, setProjectsList] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('All')
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await api.projects.getAll()
        if (Array.isArray(data) && data.length > 0) {
          setProjectsList(data)
        } else {
          setProjectsList(fallbackProjects)
        }
      } catch (err) {
        console.warn('API unavailable, using fallback CV projects:', err)
        setProjectsList(fallbackProjects)
      } finally {
        setLoading(false)
      }
    }
    fetchProjects()
  }, [])

  const availableCategories = ['All', ...new Set(projectsList.map((p) => p.category).filter(Boolean))]
  const filtered = projectsList.filter((p) => activeFilter === 'All' || p.category === activeFilter)

  return (
    <section id="projects" className="relative">
      <div className="section-container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="section-eyebrow">03 · Selected Work</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-sm text-zinc-400 max-w-md">
              Production e-commerce platforms, multi-tenant SaaS engines, TypeScript monorepos, and automated B2B diagnostics pipelines.
            </p>
          </div>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {availableCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                activeFilter === cat
                  ? 'bg-emerald-500 text-zinc-950 font-semibold'
                  : 'bg-white/[0.03] text-zinc-400 border border-white/10 hover:text-white hover:border-emerald-500/35'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-400 rounded-full animate-spin" />
            <p className="text-zinc-500 text-xs font-mono">Loading projects from database...</p>
          </div>
        ) : (
          <motion.div layout className="grid md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <ProjectCard key={project._id || project.id || i} project={project} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="card-glow p-12 text-center text-zinc-500">
            <p className="font-mono text-sm">No projects found in this category yet.</p>
          </div>
        )}

        {/* GitHub CTA */}
        <div className="mt-12 text-center">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary inline-flex"
          >
            <Github size={16} />
            Explore more repositories on GitHub
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
