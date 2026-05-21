import { motion } from 'framer-motion'
import { FiDownload } from 'react-icons/fi'
import { skills, values } from '../data/experience'
import { SectionHeader, RevealWrapper, SkillBar } from '../components/ui'

const valueIcons = {
  target: '🎯',
  users: '🤝',
  book: '📖',
  link: '🌉',
}

export default function About() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen">
      {/* Intro */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="section-label mb-3">About Me</p>
              <h1 className="section-heading mb-6">
                A Builder at the Edge of Healthcare and Technology
              </h1>
              <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  I'm a self-directed health-tech developer based in Northern Nigeria, working at the intersection of community healthcare, Firebase development, and practical digital system design.
                </p>
                <p>
                  My path into technology came through healthcare. Spending time in community health settings — vaccination campaigns, primary care centers, and health outreach programs — showed me how much inefficiency exists in the systems that serve the most vulnerable people.
                </p>
                <p>
                  I started learning to code not to get a startup job, but to solve the specific problems I was observing: paper-based lab records, health information that never reached Hausa-speaking communities, informal marketplaces with no digital infrastructure.
                </p>
                <p>
                  Today, I build Firebase-powered web systems, design community health tools, and create multilingual health education content — always with a focus on practical deployment in real community settings.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-8">
                <a
                  href="/resume.pdf"
                  download
                  className="btn-primary"
                  aria-label="Download my resume"
                >
                  <FiDownload size={16} />
                  Download Resume
                </a>
              </div>
            </motion.div>

            {/* Photo placeholder + info cards */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4"
            >
              {/* Photo placeholder */}
              <div className="card overflow-hidden">
                <div className="h-72 bg-gradient-to-br from-teal-100 to-teal-50 dark:from-teal-900/30 dark:to-slate-800 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-teal-200 dark:bg-teal-800 mx-auto mb-3 flex items-center justify-center">
                      <span className="text-4xl font-display font-bold text-teal-600 dark:text-teal-400">A</span>
                    </div>
                    <p className="text-sm text-slate-400 dark:text-slate-600">Profile photo</p>
                  </div>
                </div>
              </div>

              {/* Quick info */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Location', value: 'Northern Nigeria' },
                  { label: 'Focus', value: 'Health-Tech + Firebase' },
                  { label: 'Languages', value: 'English · Hausa' },
                  { label: 'Status', value: 'Open to Work' },
                ].map(({ label, value }) => (
                  <div key={label} className="card p-4">
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">{label}</p>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white dark:bg-slate-900/30">
        <div className="section-container">
          <SectionHeader
            label="Core Values"
            title="How I Approach My Work"
            subtitle="The principles that guide every project I take on, every system I design."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <RevealWrapper key={value.title} delay={i * 80}>
                <div className="card p-6 hover:shadow-md transition-shadow h-full">
                  <span className="text-3xl mb-4 block">{valueIcons[value.icon]}</span>
                  <h3 className="font-display font-semibold text-slate-900 dark:text-white text-lg mb-2">
                    {value.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section-padding bg-slate-50 dark:bg-slate-950">
        <div className="section-container">
          <SectionHeader
            label="Technical Skills"
            title="What I Work With"
            subtitle="An honest assessment of my current skill levels across frontend, Firebase, and health-tech domains."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {Object.entries(skills).map(([category, skillList], catIndex) => (
              <RevealWrapper key={category} delay={catIndex * 100}>
                <div className="card p-7">
                  <h3 className="text-xs font-mono font-medium text-teal-600 dark:text-teal-400 uppercase tracking-widest mb-6">
                    {category === 'frontend' ? 'Frontend Development'
                      : category === 'backend' ? 'Firebase & Backend'
                      : category === 'healthtech' ? 'Health Technology'
                      : 'Tools & Workflow'}
                  </h3>
                  <div className="space-y-5">
                    {skillList.map((skill, j) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        delay={j * 80}
                      />
                    ))}
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>

          <RevealWrapper className="mt-8">
            <p className="text-center text-xs text-slate-400 dark:text-slate-600 max-w-lg mx-auto">
              * Skill percentages reflect honest self-assessment of practical working ability, not completion of any specific certification or course.
            </p>
          </RevealWrapper>
        </div>
      </section>
    </div>
  )
}
