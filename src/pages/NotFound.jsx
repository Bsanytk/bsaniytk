import { Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center section-padding">
      <div className="text-center max-w-md">
        <div className="text-8xl font-display font-bold text-teal-100 dark:text-teal-900/40 mb-4">
          404
        </div>
        <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-3">
          Page Not Found
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8">
          This page doesn't exist or has been moved. Let's get you back on track.
        </p>
        <Link to="/" className="btn-primary">
          <FiArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    </div>
  )
}
