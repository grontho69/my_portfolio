import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ArrowUpRight, Terminal } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo, navItems } from '../data/portfolioData'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)

      if (location.pathname === '/') {
        const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact']
        const current = sections.find((section) => {
          const el = document.getElementById(section)
          if (el) {
            const rect = el.getBoundingClientRect()
            return rect.top <= 140 && rect.bottom >= 140
          }
          return false
        })
        if (current) setActiveSection(current)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  const handleNavClick = (href) => {
    setIsOpen(false)

    if (location.pathname === '/') {
      if (href === '#home' || href === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else if (href.startsWith('#')) {
        const el = document.getElementById(href.slice(1))
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      if (href === '#home' || href === '/') {
        navigate('/')
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else if (href.startsWith('#')) {
        navigate('/' + href)
      } else {
        navigate(href)
      }
    }
  }

  const isActive = (href) => {
    if (location.pathname === '/') {
      return href.startsWith('#') && activeSection === href.slice(1)
    }
    return location.pathname === href
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <div
          className={`mx-auto transition-all duration-300 ${
            scrolled
              ? 'max-w-5xl mt-3 px-4'
              : 'max-w-6xl mt-0 px-4 sm:px-6 lg:px-8'
          }`}
        >
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              scrolled
                ? 'glass border rounded-2xl px-4 sm:px-5 h-14 shadow-card'
                : 'h-20'
            }`}
          >
            {/* Brand */}
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2.5 group"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                <Terminal size={17} className="text-emerald-400" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-sm sm:text-base text-white tracking-tight">
                  mahathir<span className="text-emerald-400">.dev</span>
                </span>
                <span className="font-mono text-[10px] text-zinc-500 hidden sm:block mt-0.5">
                  Full-Stack · SaaS
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) =>
                item.href.startsWith('#') ? (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={`nav-link cursor-pointer ${isActive(item.href) ? 'active text-white' : ''}`}
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={`nav-link ${isActive(item.href) ? 'active text-white' : ''}`}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* Right Action + Mobile Menu Button */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleNavClick('#contact')}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-zinc-950 bg-emerald-400 hover:bg-emerald-300 transition-colors cursor-pointer"
              >
                Hire Me
                <ArrowUpRight size={14} />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 hover:text-white cursor-pointer"
                aria-label="Open menu"
              >
                <Menu size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-dark-800 border-l border-white/10 md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <span className="font-display font-bold text-white">
                  mahathir<span className="text-emerald-400">.dev</span>
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <nav className="p-4 space-y-1 flex-1">
                {navItems.map((item) =>
                  item.href.startsWith('#') ? (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavClick(item.href)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                        isActive(item.href)
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : 'text-zinc-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      key={item.label}
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive(item.href)
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : 'text-zinc-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </nav>

              <div className="p-5 border-t border-white/10 space-y-3">
                <button
                  type="button"
                  onClick={() => handleNavClick('#contact')}
                  className="btn-primary w-full py-2.5 text-sm cursor-pointer"
                >
                  <span>Hire Me</span>
                  <ArrowUpRight size={15} />
                </button>
                <p className="text-[11px] font-mono text-zinc-500 text-center">
                  {personalInfo.email}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
