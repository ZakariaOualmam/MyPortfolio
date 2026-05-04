export const SKILLS = [
  { id: 'flutter',  name: 'Flutter',     color: '#54C5F8', desc: 'Cross-platform mobile development',     level: 95, icon: '🦋' },
  { id: 'kotlin',   name: 'Kotlin',      color: '#A97BFF', desc: 'Android native with Jetpack Compose',   level: 90, icon: '⚙️' },
  { id: 'mvvm',     name: 'MVVM',        color: '#00d4ff', desc: 'Architecture patterns & clean code',    level: 92, icon: '🏗️' },
  { id: 'odoo',     name: 'Odoo',        color: '#714B67', desc: 'Python / QWeb ERP development',         level: 85, icon: '🐍' },
  { id: 'firebase', name: 'Firebase',    color: '#FFCA28', desc: 'Real-time DB, Auth, Cloud',             level: 88, icon: '🔥' },
  { id: 'ts',       name: 'TypeScript',  color: '#3178C6', desc: 'Type-safe JavaScript development',      level: 87, icon: '📘' },
  { id: 'figma',    name: 'Figma',       color: '#F24E1E', desc: 'UI/UX design & prototyping',            level: 80, icon: '🎨' },
] as const;

export type Skill = (typeof SKILLS)[number];

export const PROJECTS = [
  {
    id: 'haqqi',
    name: 'HAQQI App',
    role: 'Technical Team Lead',
    desc: 'Legal platform with MVVM architecture and REST API integration. Led a cross-functional mobile team to deliver a production-grade legal solution.',
    tags: ['Flutter', 'MVVM', 'REST API', 'Team Lead'],
    color: '#00d4ff',
    accent: '#003350',
    icon: '⚖️',
    link: '#',
  },
  {
    id: 'mzra3ti',
    name: 'Mzra3ti',
    role: 'Product Owner',
    desc: 'AgroTech platform revolutionizing smart farming in Morocco. Flutter + Firebase with real-time crop monitoring and AI-driven insights.',
    tags: ['Flutter', 'Firebase', 'AgroTech', 'Product Owner'],
    color: '#06ffd4',
    accent: '#003330',
    icon: '🌾',
    link: '#',
  },
  {
    id: 'haircut',
    name: 'HairCut App',
    role: 'Developer',
    desc: 'Modern salon booking application with real-time slot management, push notifications, and a clean intuitive UI.',
    tags: ['Flutter', 'UI/UX', 'Booking', 'Firebase'],
    color: '#a855f7',
    accent: '#200035',
    icon: '✂️',
    link: '#',
  },
  {
    id: 'bank',
    name: 'BankAccountSystem',
    role: 'Developer',
    desc: 'Abstract financial system with node-based transaction visualization, real-time ledger, and secure authentication flow.',
    tags: ['Kotlin', 'Compose', 'Architecture', 'Security'],
    color: '#FFCA28',
    accent: '#332500',
    icon: '🏦',
    link: '#',
  },
] as const;

export type Project = (typeof PROJECTS)[number];

export const TIMELINE = [
  {
    id: 'givenx',
    year: '2023 – Present',
    company: 'GivenX',
    role: 'Technical Team Lead',
    desc: 'Leading mobile development team for the HAQQI legal platform. Architecting scalable Flutter solutions with CI/CD pipelines.',
    color: '#00d4ff',
    icon: '⚡',
  },
  {
    id: 'eezee',
    year: '2022 – 2023',
    company: 'Eezee-It',
    role: 'Odoo Developer',
    desc: 'Developed custom Odoo modules with Python and QWeb. Delivered end-to-end ERP customizations for enterprise clients.',
    color: '#a855f7',
    icon: '🐍',
  },
  {
    id: 'personal',
    year: '2021 – 2022',
    company: 'Personal Projects',
    role: 'Founder & Developer',
    desc: 'Built Mzra3ti AgroTech platform as Product Owner and Lead Developer. Established technical foundations for smart farming.',
    color: '#06ffd4',
    icon: '🌾',
  },
] as const;

export type TimelineItem = (typeof TIMELINE)[number];

export const CONTACT_LINKS = [
  { label: 'Email',    value: 'zakaria.oualmam@gmail.com',      href: 'mailto:zakaria.oualmam@gmail.com', icon: '📧', color: '#00d4ff' },
  { label: 'GitHub',   value: 'github.com/zakaria-oualmam',     href: 'https://github.com',               icon: '🐙', color: '#a855f7' },
  { label: 'LinkedIn', value: 'linkedin.com/in/zakaria-oualmam', href: 'https://linkedin.com',             icon: '💼', color: '#06ffd4' },
] as const;

export const TERMINAL_LINES = [
  { text: '> Initializing contact protocol...', delay: 0.1, color: '#00d4ff' },
  { text: '> Loading credentials...',            delay: 0.5, color: '#a855f7' },
  { text: '> Connection established. ✓',        delay: 1.0, color: '#06ffd4' },
  { text: '> Ready to receive transmissions.',   delay: 1.5, color: 'rgba(255,255,255,0.7)' },
] as const;
