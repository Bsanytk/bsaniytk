import { Link } from 'react-router-dom'
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiFacebook } from 'react-icons/fi'
import { SiFirebase } from 'react-icons/si'

const footerLinks = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Experience', path: '/experience' },
  { label: 'Contact', path: '/contact' },
]

const socials = [
  { icon: FiGithub, href: 'https://github.com', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: FiTwitter, href: 'https://x.com', label: 'Twitter' },
  { icon: FiFacebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: FiMail, href: 'mailto:ceo@katsinaonlinebusiness.com.ng', label: 'Email' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
      role="contentinfo"
    >
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center text-white font-display font-bold text-sm">
                A
              </div>
              <span className="font-display font-semibold text-slate-900 dark:text-white">
                Abuabdurrahman
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
              Health-Tech Builder & Firebase Developer. Building practical digital systems for healthcare and community empowerment.
            </p>
            <div className="flex items-center gap-1 mt-4 text-xs text-slate-400 dark:text-slate-600">
              <SiFirebase size={12} className="text-amber-500" />
              <span>Firebase-powered portfolio</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-mono font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <ul className="space-y-2">
              {footerLinks.map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="text-sm text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors underline-anim"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xs font-mono font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
              Connect
            </h3>
            <div className="flex gap-3 mb-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Open to collaborations, healthcare projects, and Firebase consulting.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400 dark:text-slate-600">
            © {year} Abuabdurrahman. Built with React + Firebase + Tailwind.
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-600">
            Northern Nigeria · Health-Tech Builder
          </p>
        </div>
      </div>
    </footer>
  )
}
