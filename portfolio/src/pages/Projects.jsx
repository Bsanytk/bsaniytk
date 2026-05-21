import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects, categories } from '../data/projects'
import ProjectCard from '../components/ui/ProjectCard'
import { SectionHeader, RevealWrapper } from '../components/ui'

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <div className="section-padding bg-slate-50 dark:bg-slate-950 min-h-screen">
      <div className="section-container">
        <SectionHeader
          label="All Work"
          title="Projects, Systems & Concepts"
          subtitle="From Firebase-powered applications to healthcare system designs and community awareness campaigns — all built with real-world purpose."
          center
        />

        {/* Category Filter */}
        <RevealWrapper className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveCategory(id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === id
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-teal-400 hover:text-teal-600 dark:hover:text-teal-400'
              }`}
              aria-pressed={activeCategory === id}
            >
              {label}
            </button>
          ))}
        </RevealWrapper>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-slate-400 dark:text-slate-600">
            <div className="text-4xl mb-3">🔍</div>
            <p>No projects in this category yet.</p>
          </div>
        )}

        {/* Count */}
        <p className="text-center mt-10 text-sm text-slate-400 dark:text-slate-600">
          Showing {filtered.length} of {projects.length} projects
        </p>
      </div>
    </div>
  )
}
