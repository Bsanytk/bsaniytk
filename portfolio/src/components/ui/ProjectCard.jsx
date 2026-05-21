import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiArrowRight } from 'react-icons/fi'
import { StatusBadge, TechTag } from '../ui'

export default function ProjectCard({ project, index = 0 }) {
  const { id, title, summary, tags, status, statusColor, impact } = project

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="card p-6 flex flex-col gap-5 hover:shadow-md hover:border-teal-200 dark:hover:border-teal-800/60 transition-all duration-300 group"
      aria-label={`Project: ${title}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <StatusBadge status={status} color={statusColor} />
          <h3 className="mt-2 text-lg font-display font-semibold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors leading-snug">
            {title}
          </h3>
        </div>
      </div>

      {/* Summary */}
      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
        {summary}
      </p>

      {/* Impact metrics */}
      {impact && (
        <div className="grid grid-cols-2 gap-2">
          {impact.metrics.slice(0, 2).map((m) => (
            <div
              key={m.label}
              className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-2.5 text-center"
            >
              <div className="text-sm font-display font-bold text-teal-600 dark:text-teal-400">
                {m.value}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">{m.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {tags.slice(0, 3).map((tag) => (
          <TechTag key={tag}>{tag}</TechTag>
        ))}
        {tags.length > 3 && (
          <span className="text-xs text-slate-400 dark:text-slate-600 self-center">
            +{tags.length - 3}
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 mt-auto">
        <Link
          to={`/projects/${id}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-teal-600 dark:text-teal-400 hover:gap-2 transition-all duration-200"
          aria-label={`View ${title} case study`}
        >
          Case Study
          <FiArrowRight size={14} />
        </Link>

        <div className="flex gap-2">
          {project.githubUrl && project.githubUrl !== '#' && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} GitHub repository`}
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
            >
              <FiGithub size={15} />
            </a>
          )}
          {project.demoUrl && project.demoUrl !== '#' && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} live demo`}
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
            >
              <FiExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
