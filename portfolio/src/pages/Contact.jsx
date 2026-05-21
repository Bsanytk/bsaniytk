import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSend, FiMail, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi'
import { SectionHeader, RevealWrapper } from '../components/ui'

// Firebase form submission (uncomment when Firebase is configured)
// import { db } from '../utils/firebase'
// import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

const contactInfo = [
  { icon: FiMail, label: 'Email', value: 'hello@abdulrahman.dev', href: 'mailto:hello@abdulrahman.dev' },
  { icon: FiGithub, label: 'GitHub', value: 'github.com/abdulrahman', href: 'https://github.com' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/abdulrahman', href: 'https://linkedin.com' },
  { icon: FiTwitter, label: 'Twitter / X', value: '@abdulrahman', href: 'https://twitter.com' },
]

const interests = [
  'Healthcare Technology Projects',
  'Firebase Development',
  'Community Digital Systems',
  'Health Education Content',
  'Open Source Collaboration',
  'Mentorship & Knowledge Sharing',
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email format'
    if (!form.message.trim()) e.message = 'Message is required'
    else if (form.message.trim().length < 20) e.message = 'Message too short (min 20 chars)'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('loading')
    try {
      // Firebase submission (uncomment when configured):
      // await addDoc(collection(db, 'contacts'), {
      //   ...form,
      //   timestamp: serverTimestamp(),
      //   read: false,
      // })

      // Simulated success for demo
      await new Promise(r => setTimeout(r, 1200))
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error('Form submission error:', err)
      setStatus('error')
    }
  }

  const inputClass = (field) => `
    w-full px-4 py-3 rounded-xl border text-sm text-slate-800 dark:text-slate-200
    bg-white dark:bg-slate-800 placeholder:text-slate-400 dark:placeholder:text-slate-600
    focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all duration-200
    ${errors[field]
      ? 'border-red-400 dark:border-red-600'
      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
    }
  `

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen section-padding">
      <div className="section-container">
        <SectionHeader
          label="Get in Touch"
          title="Let's Build Something Meaningful"
          subtitle="Whether you have a healthcare tech project, a Firebase question, or just want to connect — I'm happy to hear from you."
          center
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Contact info sidebar */}
          <RevealWrapper className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <h3 className="font-display font-semibold text-slate-900 dark:text-white mb-4 text-lg">
                Contact Information
              </h3>
              <div className="space-y-4">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 dark:text-teal-400 group-hover:bg-teal-100 dark:group-hover:bg-teal-900/60 transition-colors shrink-0">
                      <Icon size={15} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 dark:text-slate-500">{label}</p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                        {value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-display font-semibold text-slate-900 dark:text-white mb-4 text-sm">
                I'm interested in...
              </h3>
              <div className="flex flex-wrap gap-2">
                {interests.map(interest => (
                  <span
                    key={interest}
                    className="text-xs px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="card p-5 border-teal-200 dark:border-teal-800/60">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                <span className="text-xs font-medium text-teal-700 dark:text-teal-400">
                  Currently Available
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Open to freelance projects, collaborations, and full-time opportunities in health-tech.
              </p>
            </div>
          </RevealWrapper>

          {/* Contact form */}
          <RevealWrapper delay={100} className="lg:col-span-3">
            <div className="card p-8">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="font-display font-semibold text-slate-900 dark:text-white text-xl mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-6">
                    Thanks for reaching out. I'll get back to you within 48 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="btn-outline"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                          Name <span className="text-red-400">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className={inputClass('name')}
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                        />
                        {errors.name && (
                          <p id="name-error" className="text-red-500 text-xs mt-1" role="alert">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                          Email <span className="text-red-400">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className={inputClass('email')}
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                        />
                        {errors.email && (
                          <p id="email-error" className="text-red-500 text-xs mt-1" role="alert">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Subject
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="What's this about?"
                        className={inputClass('subject')}
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Message <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project, collaboration idea, or question..."
                        className={`${inputClass('message')} resize-none`}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                      />
                      {errors.message && (
                        <p id="message-error" className="text-red-500 text-xs mt-1" role="alert">{errors.message}</p>
                      )}
                    </div>

                    {status === 'error' && (
                      <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                        <p className="text-red-600 dark:text-red-400 text-sm">
                          Something went wrong. Please try again or email me directly.
                        </p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="btn-primary w-full justify-center py-3 disabled:opacity-60 disabled:cursor-not-allowed"
                      aria-live="polite"
                    >
                      {status === 'loading' ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <FiSend size={16} />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </RevealWrapper>
        </div>
      </div>
    </div>
  )
}
