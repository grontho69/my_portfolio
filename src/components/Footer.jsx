import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Github, Linkedin, Mail, Phone, Terminal, ArrowUp } from 'lucide-react'
import { personalInfo, socialLinks } from '../data/portfolioData'

export default function Footer() {
  const navigate = useNavigate()
  const location = useLocation()

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const year = new Date().getFullYear()

  const handleQuickLink = (id) => {
    if (location.pathname === '/') {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/#' + id)
    }
  }

  const socialIcons = [
    { icon: Github, href: socialLinks.github, label: 'GitHub' },
    { icon: Linkedin, href: socialLinks.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
    ...(personalInfo.phone
      ? [{ icon: Phone, href: `tel:${personalInfo.phone.replace(/\s+/g, '')}`, label: 'Phone' }]
      : []),
  ]

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-dark-950/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-1.5">
            <Link to="/" className="flex items-center gap-2.5 group cursor-pointer" onClick={scrollToTop}>
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                <Terminal size={15} className="text-emerald-400" />
              </div>
              <span className="font-display font-bold text-white">
                mahathir<span className="text-emerald-400">.dev</span>
              </span>
            </Link>
            <p className="text-zinc-500 text-xs text-center md:text-left">
              Full-Stack Developer · E-Commerce, Custom Web Apps & Multi-Tenant SaaS
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <button type="button" onClick={() => handleQuickLink('about')} className="text-zinc-400 hover:text-white transition-colors cursor-pointer">
              About
            </button>
            <button type="button" onClick={() => handleQuickLink('skills')} className="text-zinc-400 hover:text-white transition-colors cursor-pointer">
              Skills
            </button>
            <button type="button" onClick={() => handleQuickLink('projects')} className="text-zinc-400 hover:text-white transition-colors cursor-pointer">
              Projects
            </button>
            <button type="button" onClick={() => handleQuickLink('experience')} className="text-zinc-400 hover:text-white transition-colors cursor-pointer">
              Experience
            </button>
            <Link to="/blog" className="text-zinc-400 hover:text-white transition-colors cursor-pointer">
              Blog
            </Link>
            <button type="button" onClick={() => handleQuickLink('contact')} className="text-zinc-400 hover:text-white transition-colors cursor-pointer">
              Contact
            </button>
          </div>

          {/* Social + Back to Top */}
          <div className="flex items-center gap-2.5">
            {socialIcons.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') || href.startsWith('tel:') ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-all cursor-pointer ml-1"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <p>© {year} {personalInfo.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-zinc-600">
            Dhaka, Bangladesh · Built with React, Vite & MongoDB
          </p>
        </div>
      </div>
    </footer>
  )
}
