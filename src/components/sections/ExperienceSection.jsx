import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2 } from 'lucide-react'
import { workExperiences, educationList } from '../../data/portfolioData'

export default function ExperienceSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="experience" className="relative">
      <div className="section-container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="section-eyebrow">04 · Career & Credentials</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="section-title">
              Experience & <span className="gradient-text">Education</span>
            </h2>
            <p className="text-sm text-zinc-400 max-w-md">
              Hands-on contract engineering, SaaS architecture, technical mentorship, and computer science foundations.
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left 8 Cols: Work Experience */}
          <div className="lg:col-span-8 space-y-5">
            {workExperiences.map((exp, idx) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="card-glow p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 flex-shrink-0">
                      <Briefcase size={19} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-display font-bold text-white leading-snug">
                        {exp.role}
                      </h3>
                      <p className="text-emerald-400 text-sm font-medium mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1 font-mono text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-zinc-200">
                      <Calendar size={12} className="text-emerald-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500">
                      <MapPin size={11} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 mb-5">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed">
                      <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="tag text-[11px]">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Right 4 Cols: Education */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="lg:col-span-4 space-y-4"
          >
            <div className="card-glow p-6">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <h3 className="text-base font-display font-bold text-white">Education</h3>
                  <p className="text-xs font-mono text-zinc-500">Academic & Specialization</p>
                </div>
              </div>

              <div className="space-y-4">
                {educationList.map((edu) => (
                  <div
                    key={edu.degree}
                    className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.07]"
                  >
                    <span className="inline-block font-mono text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded mb-2">
                      {edu.year}
                    </span>
                    <h4 className="text-sm font-display font-bold text-white leading-snug">
                      {edu.degree}
                    </h4>
                    <p className="text-xs text-zinc-400 mt-1">{edu.institution}</p>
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
