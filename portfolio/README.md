# Abdulrahman — Health-Tech Portfolio

> A professional portfolio showcasing Health-Tech building, Firebase development, and community technology innovation.

[![Deploy Status](https://img.shields.io/badge/Status-Production_Ready-teal?style=flat-square)](https://abdulrahman.dev)
[![Built with](https://img.shields.io/badge/Built_with-React_%2B_Firebase-orange?style=flat-square)](https://react.dev)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Backend | Firebase (Firestore, Auth, Storage, Functions) |
| Icons | React Icons |
| Routing | React Router v6 |
| Deployment | Vercel / GitHub Pages |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx        # Sticky nav with dark mode + mobile menu
│   │   ├── Footer.jsx        # Site footer with links + socials
│   │   └── Layout.jsx        # Page wrapper
│   └── ui/
│       ├── index.jsx          # Reusable UI components (RevealWrapper, SectionHeader, SkillBar...)
│       └── ProjectCard.jsx    # Project card component
├── data/
│   ├── projects.js            # All 7 project case studies
│   └── experience.js          # Skills, experience, values
├── hooks/
│   ├── useTheme.js            # Dark/light mode toggle
│   └── useScrollReveal.js     # Scroll-triggered reveal animations
├── pages/
│   ├── Home.jsx               # Hero + stats + focus areas + featured projects
│   ├── Projects.jsx           # Filterable project grid
│   ├── ProjectDetail.jsx      # Individual project case study
│   ├── About.jsx              # Bio + values + skills
│   ├── Experience.jsx         # Timeline of experience
│   ├── Contact.jsx            # Contact form with Firebase integration
│   └── NotFound.jsx           # 404 page
└── utils/
    └── firebase.js            # Firebase configuration + service exports
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/healthtech-portfolio.git
cd healthtech-portfolio

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your Firebase credentials

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview  # Preview production build locally
```

---

## 🔥 Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Firestore**, **Authentication** (Email + Google), **Storage**, **Hosting**, and **Analytics**
4. Copy your project credentials into `.env`
5. Deploy Firestore security rules:

```bash
npm install -g firebase-tools
firebase login
firebase init
firebase deploy --only firestore:rules
```

### Firestore Collections

| Collection | Purpose |
|------------|---------|
| `contacts` | Contact form submissions |
| `projects` | (Optional) CMS-managed project data |
| `analytics` | Page view tracking |

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Connect your GitHub repo
4. Add environment variables in Vercel dashboard
5. Deploy! Vercel auto-detects Vite.

### Deploy to GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "npm run build && gh-pages -d dist"

npm run deploy
```

**Note for GitHub Pages:** Set `base` in `vite.config.js` to your repo name if not using custom domain:
```js
base: '/your-repo-name/'
```

### GitHub Actions (Automatic)

The included `.github/workflows/deploy.yml` automatically:
1. Runs on every push to `main`
2. Builds the project
3. Deploys to GitHub Pages

Add your Firebase environment variables as **GitHub Secrets** (Settings → Secrets → Actions).

---

## ✅ Features

- [x] 5-page portfolio (Home, Projects, About, Experience, Contact)
- [x] Dark / Light mode with system preference detection
- [x] Fully responsive (mobile-first)
- [x] Scroll-reveal animations
- [x] Project filtering by category
- [x] Individual project case study pages
- [x] Firebase contact form integration (ready to activate)
- [x] Skill bars with animated reveals
- [x] SEO meta tags + Open Graph + structured data
- [x] Accessible (semantic HTML, ARIA labels, keyboard nav)
- [x] GitHub Actions CI/CD workflow
- [x] Vercel + GitHub Pages deployment ready

---

## 🎨 Customization

### Colors
Edit `tailwind.config.js` — primary color is `teal`. Swap for any Tailwind color:
```js
// Change 'teal' to your preferred color throughout the codebase
```

### Content
- **Projects:** Edit `src/data/projects.js`
- **Experience:** Edit `src/data/experience.js`
- **Personal info:** Update `src/pages/About.jsx` and `src/pages/Home.jsx`

### Fonts
Edit `index.html` Google Fonts import and `tailwind.config.js` font families.

---

## 📄 License

MIT License — feel free to use this template for your own portfolio.

---

*Built by Abdulrahman · Health-Tech Builder · Northern Nigeria*
