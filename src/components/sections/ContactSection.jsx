import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Mail, Phone, Github, Linkedin, MapPin, Send, CheckCircle2, ArrowUpRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { personalInfo, socialLinks } from '../../data/portfolioData'

const contactItems = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    desc: 'Direct response within 24 hours',
  },
  {
    icon: Phone,
    label: 'Phone / WhatsApp',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s+/g, '')}`,
    desc: 'Available for calls & quick syncs',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/grontho69',
    href: socialLinks.github,
    desc: 'Source code & open repositories',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Mahathir Mohammad',
    href: socialLinks.linkedin,
    desc: 'Professional profile & network',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: personalInfo.location,
    href: null,
    desc: 'Open to remote & contract roles globally',
  },
]

export default function ContactSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const encoded = new URLSearchParams({
        'form-name': 'contact',
        ...formData,
      }).toString()

      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded,
      }).catch(() => {})

      setStatus('success')
      toast.success("Message sent! I'll get back to you soon.")
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    } catch {
      setStatus('error')
      toast.error('Failed to send message. Please email me directly.')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <section id="contact" className="relative">
      <div className="section-container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="section-eyebrow">05 · Contact</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="section-title">
              Let's build something <span className="gradient-text">dependable</span>
            </h2>
            <p className="text-sm text-zinc-400 max-w-md">
              Hiring for a Full-Stack / SaaS role or need a custom e-commerce platform built end to end? Reach out directly.
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 space-y-3"
          >
            {contactItems.map(({ icon: Icon, label, value, href, desc }) => {
              const content = (
                <div className="card-glow p-4 flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 flex-shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                      {label}
                    </p>
                    <p className="text-sm font-semibold text-white truncate">{value}</p>
                    <p className="text-xs text-zinc-500">{desc}</p>
                  </div>
                  {href && (
                    <ArrowUpRight
                      size={16}
                      className="text-zinc-500 group-hover:text-emerald-400 transition-colors flex-shrink-0"
                    />
                  )}
                </div>
              )

              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') || href.startsWith('tel:') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="block"
                >
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              )
            })}
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="lg:col-span-7 card-glow p-6 sm:p-8"
          >
            <h3 className="text-xl font-display font-bold text-white mb-1.5">
              Send a Direct Message
            </h3>
            <p className="text-sm text-zinc-400 mb-6">
              Share your project scope, role details, or a quick hello.
            </p>

            <form
              name="contact"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <input type="hidden" name="form-name" value="contact" />

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-zinc-400 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="input-field"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-zinc-400 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono text-zinc-400 mb-1.5">
                  Subject *
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Full-Stack Role / E-Commerce Project Inquiry"
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-zinc-400 mb-1.5">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, timeline, or project requirements..."
                  className="input-field resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full py-3.5 cursor-pointer disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-zinc-900/30 border-t-zinc-950 rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : status === 'success' ? (
                  <>
                    <CheckCircle2 size={16} />
                    <span>Message Sent</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
