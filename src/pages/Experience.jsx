import { motion } from 'framer-motion'
import { FiCode, FiHeart, FiBookOpen } from 'react-icons/fi'
import { HiCheckCircle } from 'react-icons/hi'
import { experience } from '../data/experience'
import { SectionHeader, RevealWrapper } from '../components/ui'

const typeConfig = {
  development: { icon: FiCode, color: 'bg-teal-100 text-teal-600 dark:bg-teal-900/40 dark:text-teal-400', dot: 'bg-teal-500' },
  volunteer: { icon: FiHeart, color: 'bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400', dot: 'bg-rose-400' },
  learning: { icon: FiBookOpen, color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400', dot: 'bg-blue-400' },
}

export default function Experience() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen section-padding">
      <div className="section-container">
        <SectionHeader
          label="Experience"
          title="The Work Behind the Work"
          subtitle="My experience spans healthcare volunteering, self-directed development, and practical community tech — often at the same time."
          center
        />

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-7 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800" />

            <div className="space-y-8">
              {experience.map((item, i) => {
                const config = typeConfig[item.type]
                const Icon = config.icon

                return (
                  <RevealWrapper key={item.title} delay={i * 100}>
                    <div className="flex gap-6 relative">
                      {/* Timeline dot */}
                      <div className="relative z-10 shrink-0">
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${config.color}`}>
                          <Icon size={20} />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="card p-6 flex-1 hover:shadow-md transition-shadow">
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                          <div>
                            <h3 className="font-display font-semibold text-slate-900 dark:text-white text-lg leading-snug">
                              {item.title}
                            </h3>
                            <p className="text-teal-600 dark:text-teal-400 text-sm font-medium mt-0.5">
                              {item.organization}
                            </p>
                          </div>
                          <span className="text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2.5 py-1 rounded-md shrink-0">
                            {item.period}
                          </span>
                        </div>

                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                          {item.description}
                        </p>

                        <ul className="space-y-2">
                          {item.highlights.map((highlight, j) => (
                            <li key={j} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                              <HiCheckCircle className="text-teal-500 mt-0.5 shrink-0" size={15} />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </RevealWrapper>
                )
              })}
            </div>
          </div>
        </div>

        {/* Learning philosophy */}
        <RevealWrapper className="mt-16 max-w-2xl mx-auto">
          <div className="card p-8 text-center border-teal-200 dark:border-teal-800/60">
            <div className="text-3xl mb-4">📌</div>
            <h3 className="font-display font-semibold text-slate-900 dark:text-white text-xl mb-3">
              A Note on My Learning Path
            </h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">
              My development experience is largely self-directed and project-driven. I learn by building real systems for real problems. Every project in my portfolio represents applied learning — not theoretical exercises — and the knowledge gaps I identify always lead to the next problem I work on solving.
            </p>
          </div>
        </RevealWrapper>
      </div>
    </div>
  )
}
