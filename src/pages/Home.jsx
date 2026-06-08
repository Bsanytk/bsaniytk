import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiFacebook } from 'react-icons/fi'
import { SiFirebase, SiReact, SiTailwindcss, SiJavascript } from 'react-icons/si'
import { projects } from '../data/projects'
import ProjectCard from '../components/ui/ProjectCard'
import { RevealWrapper, SectionHeader } from '../components/ui'

const stats = [
  { value: '7+', label: 'Projects Built' },
  { value: '200+', label: 'Volunteer Hours' },
  { value: '5+', label: 'Communities Reached' },
  { value: '3', label: 'Languages Supported' },
]

const techIcons = [
  { Icon: SiReact, name: 'React', color: 'text-sky-400' },
  { Icon: SiFirebase, name: 'Firebase', color: 'text-amber-400' },
  { Icon: SiJavascript, name: 'JavaScript', color: 'text-yellow-400' },
  { Icon: SiTailwindcss, name: 'Tailwind', color: 'text-cyan-400' },
]

const focusAreas = [
  {
    icon: '🏥',
    title: 'Healthcare Systems',
    description: 'Digital tools for clinics, labs, and community health outreach that work in low-resource environments.',
  },
  {
    icon: '🔥',
    title: 'Firebase Development',
    description: 'Real-time databases, authentication systems, and cloud functions powering practical web applications.',
  },
  {
    icon: '🌍',
    title: 'Community Technology',
    description: 'Multilingual, mobile-first platforms connecting communities to services, information, and markets.',
  },
]

export default function Home() {
  const featured = projects.slice(0, 3)

  return (
    <div>
      {/* Hero */}
      <section
        className="relative min-h-[90vh] flex items-center bg-grid overflow-hidden"
        aria-label="Hero section"
      >
        {/* Glow orb */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-400/5 dark:bg-teal-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="section-container section-padding relative">
          <div className="max-w-3xl">
            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal-50 dark:bg-teal-900/30 border border-teal-200 dark:border-teal-800 rounded-full mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              <span className="text-xs font-medium text-teal-700 dark:text-teal-300">
                Open to collaborations & healthcare projects
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 dark:text-white leading-tight mb-5"
            >
              Building{' '}
              <span className="gradient-text">Health-Tech</span>
              <br />
              for the Communities
              <br />
              That Need It Most
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl mb-8"
            >
              I'm Sulaiman Babangida Sani, a Firebase developer and health-tech builder focused on practical digital systems
              for healthcare delivery, community marketplaces, and health information access across
              Northern Nigeria and beyond.
            </motion.p>

            {/* Tech badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              {techIcons.map(({ Icon, name, color }) => (
                <div
                  key={name}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400"
                >
                  <Icon className={color} size={14} />
                  {name}
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <Link to="/projects" className="btn-primary">
                View My Work
                <FiArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn-outline">
                Get in Touch
              </Link>
              <a
                href="/resume.pdf"
                download
                className="btn-outline"
                aria-label="Download resume PDF"
              >
                <FiDownload size={16} />
                Resume
              </a>
            </motion.div>
          </div>

          {/* Social links — vertical on desktop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="hidden lg:flex flex-col items-center gap-4 absolute right-0 top-1/2 -translate-y-1/2"
          >
            <div className="w-px h-16 bg-slate-200 dark:bg-slate-800" />
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
            >
              <FiGithub size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
            >
              <FiFacebook size={18} />
            </a>
            <div className="w-px h-16 bg-slate-200 dark:bg-slate-800" />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section
        className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
        aria-label="Key statistics"
      >
        <div className="section-container py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden">
            {stats.map((stat, i) => (
              <RevealWrapper key={stat.label} delay={i * 80}>
                <div className="bg-white dark:bg-slate-950 px-8 py-6 text-center">
                  <div className="text-3xl font-display font-bold text-teal-600 dark:text-teal-400 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="section-padding bg-slate-50 dark:bg-slate-950" aria-label="Focus areas">
        <div className="section-container">
          <SectionHeader
            label="What I Build"
            title="Health-Tech at the Intersection of Community and Code"
            subtitle="My work sits at the crossroads of healthcare knowledge, Firebase development, and community-focused design — producing systems that actually get used."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {focusAreas.map((area, i) => (
              <RevealWrapper key={area.title} delay={i * 100}>
                <div className="card p-7 hover:shadow-md hover:border-teal-200 dark:hover:border-teal-800/60 transition-all duration-300 h-full">
                  <div className="text-3xl mb-4">{area.icon}</div>
                  <h3 className="font-display font-semibold text-slate-900 dark:text-white text-lg mb-3">
                    {area.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding bg-white dark:bg-slate-900/20" aria-label="Featured projects">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <SectionHeader
              label="Featured Work"
              title="Projects with Real-World Purpose"
              subtitle="A selection of health-tech systems, Firebase applications, and community tools."
            />
            <Link
              to="/projects"
              className="btn-outline shrink-0 self-start sm:self-end"
              aria-label="View all projects"
            >
              All Projects
              <FiArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-padding bg-teal-600 dark:bg-teal-700" aria-label="Call to action">
        <div className="section-container text-center">
          <RevealWrapper>
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
              Building Something in Healthcare or Community Tech?
            </h2>
            <p className="text-teal-100 text-lg max-w-xl mx-auto mb-8">
              I'm open to collaborations, freelance projects, and opportunities where technology meets community impact.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-teal-700 font-medium rounded-xl hover:bg-teal-50 transition-colors"
            >
              Start a Conversation
              <FiArrowRight size={16} />
            </Link>
          </RevealWrapper>
        </div>
      </section>
    </div>
  )
}
