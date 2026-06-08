import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiGithub, FiExternalLink } from 'react-icons/fi'
import { HiCheckCircle } from 'react-icons/hi'
import { projects } from '../data/projects'
import { StatusBadge, TechTag, RevealWrapper } from '../components/ui'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find(p => p.id === id)

  if (!project) return <Navigate to="/projects" replace />

  const {
    title, summary, problem, solution, tags, status, statusColor,
    architecture, features, impact, improvements, githubUrl, demoUrl,
  } = project

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen">
      {/* Back nav */}
      <div className="section-container pt-8 pb-0">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors mb-8 group"
        >
          <FiArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>
      </div>

      {/* Header */}
      <header className="section-container pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <StatusBadge status={status} color={statusColor} />
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 dark:text-white leading-tight mb-5">
            {title}
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl mb-6">
            {summary}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map(tag => <TechTag key={tag}>{tag}</TechTag>)}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            {githubUrl && githubUrl !== '#' && (
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <FiGithub size={16} />
                View on GitHub
              </a>
            )}
            {demoUrl && demoUrl !== '#' && (
              <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <FiExternalLink size={16} />
                Live Demo
              </a>
            )}
          </div>
        </motion.div>
      </header>

      {/* Content */}
      <div className="section-container pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Screenshot placeholder */}
            <RevealWrapper>
              <div className="card overflow-hidden">
                <div className="h-64 bg-gradient-to-br from-teal-50 to-slate-100 dark:from-teal-900/20 dark:to-slate-800 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl mb-3">📸</div>
                    <p className="text-sm text-slate-400 dark:text-slate-600">
                      Screenshots coming soon
                    </p>
                  </div>
                </div>
              </div>
            </RevealWrapper>

            {/* Problem */}
            <RevealWrapper>
              <div className="card p-7">
                <h2 className="text-xl font-display font-semibold text-slate-900 dark:text-white mb-3">
                  The Problem
                </h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{problem}</p>
              </div>
            </RevealWrapper>

            {/* Solution */}
            <RevealWrapper delay={50}>
              <div className="card p-7">
                <h2 className="text-xl font-display font-semibold text-slate-900 dark:text-white mb-3">
                  The Approach
                </h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{solution}</p>
              </div>
            </RevealWrapper>

            {/* Architecture */}
            <RevealWrapper delay={100}>
              <div className="card p-7">
                <h2 className="text-xl font-display font-semibold text-slate-900 dark:text-white mb-4">
                  Technical Architecture
                </h2>
                <ul className="space-y-3">
                  {architecture.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-400 text-sm">
                      <span className="mt-0.5 text-teal-500 shrink-0">▸</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealWrapper>

            {/* Features */}
            <RevealWrapper delay={120}>
              <div className="card p-7">
                <h2 className="text-xl font-display font-semibold text-slate-900 dark:text-white mb-4">
                  Key Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <HiCheckCircle className="text-teal-500 mt-0.5 shrink-0" size={16} />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </RevealWrapper>

            {/* Future Improvements */}
            <RevealWrapper delay={140}>
              <div className="card p-7">
                <h2 className="text-xl font-display font-semibold text-slate-900 dark:text-white mb-4">
                  Future Improvements
                </h2>
                <ul className="space-y-2">
                  {improvements.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-500 dark:text-slate-400 text-sm">
                      <span className="text-teal-400 shrink-0">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealWrapper>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Impact metrics */}
            {impact && (
              <RevealWrapper>
                <div className="card p-6 sticky top-24">
                  <h3 className="text-xs font-mono font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
                    {impact.label}
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {impact.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="bg-teal-50 dark:bg-teal-900/20 rounded-xl p-4 text-center border border-teal-100 dark:border-teal-800/40"
                      >
                        <div className="text-xl font-display font-bold text-teal-600 dark:text-teal-400 mb-1">
                          {m.value}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-500 leading-snug">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map(tag => <TechTag key={tag}>{tag}</TechTag>)}
                    </div>
                  </div>
                </div>
              </RevealWrapper>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
