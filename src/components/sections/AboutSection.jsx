import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { ShoppingBag, Server, Shield, Zap, MapPin, Users } from 'lucide-react'
import { personalInfo, coreMetrics } from '../../data/portfolioData'

const focusPillars = [
  {
    icon: ShoppingBag,
    title: 'Custom E-Commerce & Print-on-Demand',
    desc: 'Storefronts, inventory dashboards, 300 DPI artwork upload pipelines, promo engines, SSLCommerz/bKash/Stripe webhooks, and Steadfast Courier API dispatch.',
  },
  {
    icon: Server,
    title: 'Multi-Tenant SaaS & Monorepos',
    desc: 'Normalized PostgreSQL schemas with Drizzle ORM, composite indexing (sub-50ms queries), Redis caching/queues, and pnpm TypeScript monorepos.',
  },
  {
    icon: Shield,
    title: 'Security, Auth & Reliability',
    desc: 'OAuth 2.0, JWT/session auth, fine-grained RBAC, OWASP input validation, offline-first IndexedDB persistence, and Jest/Supertest E2E suites.',
  },
  {
    icon: Zap,
    title: 'DevOps, CI/CD & Performance',
    desc: 'Dockerized Linux deployments, scheduled GitHub Actions automation pipelines, AWS S3/R2 storage, and Core Web Vitals optimization.',
  },
]

export default function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" className="relative">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="section-eyebrow">01 · About</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="section-title">
              Engineering systems built for{' '}
              <span className="gradient-text">real business impact</span>
            </h2>
            <p className="font-mono text-xs text-zinc-500">
              End-to-end ownership · Architecture to Production
            </p>
          </div>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-5">
          {/* Main Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 card-glow p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <span className="tag-emerald">Professional Summary</span>
              <p className="text-zinc-200 text-base sm:text-lg leading-relaxed">
                {personalInfo.shortBio}
              </p>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                {personalInfo.longBio}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-white/[0.07]">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                <MapPin size={18} className="text-emerald-400 flex-shrink-0" />
                <div>
                  <p className="text-xs font-mono text-zinc-500">Base & Availability</p>
                  <p className="text-sm font-medium text-white">Dhaka, BD · Remote Ready</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                <Users size={18} className="text-amber-400 flex-shrink-0" />
                <div>
                  <p className="text-xs font-mono text-zinc-500">Community Role</p>
                  <p className="text-sm font-medium text-white">Technical Mentor @ Programming Hero</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Metrics 2x2 Bento */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {coreMetrics.map((m) => (
              <div
                key={m.label}
                className="card-glow p-5 flex flex-col justify-between"
              >
                <span className="text-3xl sm:text-4xl font-display font-bold gradient-text">
                  {m.value}
                </span>
                <div className="mt-4">
                  <p className="text-sm font-semibold text-white">{m.label}</p>
                  <p className="text-xs text-zinc-500 mt-0.5 leading-snug">{m.sub}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* 4 Engineering Pillars Row */}
          {focusPillars.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.2 + i * 0.06 }}
              className="lg:col-span-3 sm:col-span-6 card-glow p-5"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mb-4">
                <Icon size={18} />
              </div>
              <h3 className="text-sm font-display font-bold text-white mb-2 leading-snug">
                {title}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
