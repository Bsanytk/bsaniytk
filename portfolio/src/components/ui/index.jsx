import { motion } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'

// Scroll-reveal wrapper
export function RevealWrapper({ children, delay = 0, className = '' }) {
  const { ref, isVisible } = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

// Section header
export function SectionHeader({ label, title, subtitle, center = false }) {
  return (
    <RevealWrapper className={`mb-12 ${center ? 'text-center' : ''}`}>
      {label && (
        <p className="section-label mb-3">{label}</p>
      )}
      <h2 className="section-heading mb-4">{title}</h2>
      {subtitle && (
        <p className={`text-slate-500 dark:text-slate-400 text-lg leading-relaxed ${center ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}>
          {subtitle}
        </p>
      )}
    </RevealWrapper>
  )
}

// Status badge
export function StatusBadge({ status, color = 'teal' }) {
  const colorMap = {
    teal: 'bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 border-teal-100 dark:border-teal-800',
    green: 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300 border-green-100 dark:border-green-800',
    amber: 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 border-amber-100 dark:border-amber-800',
    blue: 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-100 dark:border-blue-800',
    purple: 'bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border-purple-100 dark:border-purple-800',
    slate: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700',
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border ${colorMap[color]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${
        color === 'green' ? 'bg-green-500' : color === 'amber' ? 'bg-amber-500' : 'bg-teal-500'
      } ${color === 'green' || color === 'teal' ? 'animate-pulse' : ''}`} />
      {status}
    </span>
  )
}

// Skill bar
export function SkillBar({ name, level, delay = 0 }) {
  const { ref, isVisible } = useScrollReveal()
  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{name}</span>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-500">{level}%</span>
      </div>
      <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-teal-500 to-teal-400 rounded-full transition-all duration-1000 ease-out"
          style={{
            width: isVisible ? `${level}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  )
}

// Stat card
export function StatCard({ value, label }) {
  return (
    <div className="card p-6 text-center hover:shadow-md transition-shadow">
      <div className="text-3xl font-display font-bold text-teal-600 dark:text-teal-400 mb-1">
        {value}
      </div>
      <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
    </div>
  )
}

// Tech tag
export function TechTag({ children }) {
  return (
    <span className="tag">{children}</span>
  )
}
