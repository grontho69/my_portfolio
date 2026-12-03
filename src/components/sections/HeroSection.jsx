import { motion } from 'framer-motion'
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Layers,
  Database,
  CreditCard,
} from 'lucide-react'
import { personalInfo, socialLinks } from '../../data/portfolioData'

const quickSpecs = [
  { icon: Layers, label: 'Frontend', value: 'React · Next.js · TS' },
  { icon: Database, label: 'Backend & DB', value: 'Node · Fastify · Postgres' },
  { icon: CreditCard, label: 'Commerce APIs', value: 'SSLCommerz · bKash · Stripe' },
  { icon: ShieldCheck, label: 'Security & Ops', value: 'RBAC · OWASP · Docker' },
]

export default function HeroSection() {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-mono text-xs text-emerald-300">
                Available for Full-Stack & SaaS Roles · {personalInfo.location}
              </span>
            </div>

            {/* Name & Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] font-display font-bold text-white tracking-tight leading-[1.08]">
                {personalInfo.name}
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-semibold mt-2 gradient-text">
                  {personalInfo.tagline}
                </span>
              </h1>
              <p className="font-mono text-xs sm:text-sm text-zinc-400 tracking-wide">
                {personalInfo.stackHeadline}
              </p>
            </div>

            {/* Summary */}
            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              {personalInfo.shortBio}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="btn-primary cursor-pointer"
              >
                <span>View Selected Projects</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="btn-secondary cursor-pointer"
              >
                Schedule a Conversation
              </button>
            </div>

            {/* Contact / Social Strip */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-emerald-500/40 transition-all"
              >
                <Github size={14} className="text-emerald-400" />
                github.com/grontho69
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-emerald-500/40 transition-all"
              >
                <Linkedin size={14} className="text-emerald-400" />
                LinkedIn
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-emerald-500/40 transition-all"
              >
                <Mail size={14} className="text-emerald-400" />
                {personalInfo.email}
              </a>
              {personalInfo.phone && (
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-emerald-500/40 transition-all"
                >
                  <Phone size={14} className="text-emerald-400" />
                  {personalInfo.phone}
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Column: Architectural Portrait & Capabilities Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="card-glow p-4 sm:p-5">
              {/* Top Bar Metadata */}
              <div className="flex items-center justify-between mb-3.5 px-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
                    Engineer Profile
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
                  <MapPin size={11} className="text-emerald-400" />
                  Dhaka, BD
                </span>
              </div>

              {/* Portrait Frame — Works cleanly on mobile, tablet & desktop */}
              <div className="relative rounded-xl overflow-hidden bg-dark-800 border border-white/10 aspect-[4/4.2] sm:aspect-[4/3.8]">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-[center_14%]"
                  onError={(e) => {
                    e.target.style.display = 'none'
                  }}
                />
                {/* Subtle bottom gradient for legibility */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-dark-950/90 via-dark-950/40 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-display font-bold text-white leading-tight">
                      {personalInfo.name}
                    </p>
                    <p className="text-[11px] font-mono text-emerald-300">
                      Full-Stack & SaaS Developer
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 backdrop-blur-md">
                    OPEN TO WORK
                  </span>
                </div>
              </div>

              {/* Mini Architecture Specs Grid */}
              <div className="grid grid-cols-2 gap-2.5 mt-3.5">
                {quickSpecs.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="p-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06]"
                  >
                    <div className="flex items-center gap-1.5 text-emerald-400 mb-1">
                      <Icon size={13} />
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {label}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-zinc-200 truncate">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
