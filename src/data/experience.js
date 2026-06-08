export const skills = {
  frontend: [
    { name: 'React', level: 80 },
    { name: 'JavaScript (ES6+)', level: 78 },
    { name: 'HTML & CSS', level: 88 },
    { name: 'Tailwind CSS', level: 85 },
    { name: 'Vite', level: 75 },
    { name: 'Responsive Design', level: 90 },
  ],
  backend: [
    { name: 'Firebase / Firestore', level: 82 },
    { name: 'Firebase Auth', level: 80 },
    { name: 'Cloud Functions', level: 70 },
    { name: 'Firebase Storage', level: 75 },
    { name: 'REST APIs', level: 72 },
    { name: 'Node.js (basics)', level: 60 },
  ],
  healthtech: [
    { name: 'Health Information Systems', level: 75 },
    { name: 'Community Health Education', level: 85 },
    { name: 'Digital Health Strategy', level: 78 },
    { name: 'WhatsApp API Integration', level: 70 },
    { name: 'Medical Terminology', level: 80 },
    { name: 'Patient Workflow Design', level: 72 },
  ],
  tools: [
    { name: 'Git & GitHub', level: 80 },
    { name: 'VS Code', level: 90 },
    { name: 'Figma (basics)', level: 65 },
    { name: 'Canva (health content)', level: 88 },
    { name: 'Firebase CLI', level: 78 },
    { name: 'Vercel / GitHub Pages', level: 82 },
  ],
}

export const techStack = [
  { name: 'React', icon: 'SiReact', color: '#61DAFB' },
  { name: 'Firebase', icon: 'SiFirebase', color: '#FFCA28' },
  { name: 'JavaScript', icon: 'SiJavascript', color: '#F7DF1E' },
  { name: 'Tailwind CSS', icon: 'SiTailwindcss', color: '#06B6D4' },
  { name: 'Node.js', icon: 'SiNodedotjs', color: '#339933' },
  { name: 'GitHub', icon: 'SiGithub', color: '#181717' },
  { name: 'Vite', icon: 'SiVite', color: '#646CFF' },
  { name: 'Figma', icon: 'SiFigma', color: '#F24E1E' },
]

export const experience = [
  {
    title: 'Independent Health-Tech Developer',
    organization: 'Freelance / Self-Directed',
    period: '2023 – Present',
    type: 'development',
    description: 'Designing and building Firebase-powered web systems focused on healthcare delivery, community marketplaces, and health information access for underserved communities.',
    highlights: [
      'Built KOB Marketplace prototype with Firebase backend and WhatsApp integration',
      'Developed community health chatbot architecture and conversation flows',
      'Created lab management system design with role-based access control',
      'Produced Hausa-language health education content distributed to 5+ communities',
    ],
  },
  {
    title: 'Community Health Volunteer',
    organization: 'Primary Health Care Centers – Northern Nigeria',
    period: '2022 – Present',
    type: 'volunteer',
    description: 'Active volunteer in community health outreach programs including vaccination campaigns, malaria testing drives, and maternal health education sessions.',
    highlights: [
      'Supported malaria RDT testing campaigns reaching hundreds of community members',
      'Facilitated maternal health group education sessions',
      'Coordinated patient flow and record collection at high-volume outreach events',
      'Documented field observations to inform digital health system designs',
    ],
  },
  {
    title: 'Health Technology Learner & Builder',
    organization: 'Self-Directed / Online Platforms',
    period: '2022 – Present',
    type: 'learning',
    description: 'Intensive self-directed learning in web development, Firebase architecture, and health informatics — applying knowledge immediately to real community-focused projects.',
    highlights: [
      'Completed Firebase web development certification pathway',
      'Built 6+ React projects exploring health-tech use cases',
      'Studied health information system design and digital health strategy',
      'Participated in online health-tech builder communities and discussions',
    ],
  },
]

export const values = [
  {
    title: 'Practical Impact',
    description: 'I build systems that solve real problems for real people — not prototype experiments that live only on slides.',
    icon: 'target',
  },
  {
    title: 'Community First',
    description: 'Technology should serve communities that are often overlooked. Every system I design considers low-bandwidth, multilingual, and mobile-first users.',
    icon: 'users',
  },
  {
    title: 'Continuous Learning',
    description: 'The health-tech space evolves rapidly. I stay curious, honest about my current limitations, and committed to growing my technical depth.',
    icon: 'book',
  },
  {
    title: 'Bridge Builder',
    description: 'I operate at the intersection of healthcare knowledge and technical implementation — translating clinical realities into digital systems.',
    icon: 'link',
  },
]
