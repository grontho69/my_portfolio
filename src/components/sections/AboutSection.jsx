import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { ShoppingBag, Layers, ShieldCheck, CloudCog, MapPin, Users, CheckCircle2 } from 'lucide-react'
import { personalInfo, coreMetrics } from '../../data/portfolioData'

const focusPillars = [
  {
    icon: ShoppingBag,
    title: 'E-Commerce & Payments',
    desc: 'High-conversion SSR storefronts, inventory & order management, promo engines, SSLCommerz/bKash/Stripe webhooks, and Steadfast Courier dispatch.',
  },
  {
    icon: Layers,
    title: 'Multi-Tenant SaaS & APIs',
    desc: 'Normalized PostgreSQL & MongoDB architectures, Drizzle ORM, sub-50ms composite-indexed queries, Redis caching, and TypeScript monorepos.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Code Quality',
    desc: 'OAuth 2.0, JWT/session authentication, Role-Based Access Control (RBAC), OWASP hardening, offline resilience, and automated Jest/Supertest suites.',
  },
  {
    icon: CloudCog,
    title: 'Cloud & DevOps Delivery',
    desc: 'Dockerized Linux deployments, AWS S3/R2 object storage, GitHub Actions CI/CD pipelines, analytics tracking, and Core Web Vitals optimization.',
  },
]

const engineeringPrinciples = [
  'Clean, type-safe TypeScript & modular full-stack architecture',
  'Database-first performance tuning & zero-data-loss UX',
  'Production security by default (RBAC, OWASP, webhook verification)',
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
              Engineering software built for{' '}
              <span className="gradient-text">scale & reliability</span>
            </h2>
            <p className="font-mono text-xs text-zinc-500">
              Independent Ownership · Architecture to Production
            </p>
          </div>
        </motion.div>

        {/* Executive Overview Grid */}
        <div className="grid lg:grid-cols-12 gap-5">
          {/* Left: Professional Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 card-glow p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="tag-emerald">Executive Profile</span>
                <span className="font-mono text-[11px] text-zinc-500">Full-Stack · SaaS</span>
              </div>

              <p className="text-zinc-100 text-base sm:text-lg font-medium leading-relaxed">
                {personalInfo.shortBio}
              </p>

              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                {personalInfo.longBio}
              </p>

              <div className="pt-2 space-y-2">
                {engineeringPrinciples.map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-5 border-t border-white/[0.07]">
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                <MapPin size={17} className="text-emerald-400 flex-shrink-0" />
                <div>
                  <p className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Location</p>
                  <p className="text-sm font-medium text-white">Dhaka, BD · Remote Ready</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                <Users size={17} className="text-amber-400 flex-shrink-0" />
                <div>
                  <p className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Mentorship</p>
                  <p className="text-sm font-medium text-white">Technical Mentor · Programming Hero</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Key Metrics 2x2 Bento */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {coreMetrics.map((m) => (
              <div
                key={m.label}
                className="card-glow p-5 flex flex-col justify-between min-h-[148px]"
              >
                <span className="text-2xl sm:text-3xl font-display font-bold gradient-text leading-tight">
                  {m.value}
                </span>
                <div className="mt-4">
                  <p className="text-sm font-semibold text-white">{m.label}</p>
                  <p className="text-xs text-zinc-500 mt-1 leading-snug">{m.sub}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Bottom Row: 4 Core Engineering Pillars */}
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
