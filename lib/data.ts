export type Project = {
  name: string;
  blurb: string;
  stack: string[];
  href: string;
  linkLabel: string;
  repositoryHref?: string;
  image: string;
  imageAlt: string;
};

export const projects: Project[] = [
  {
    name: '21estates',
    blurb:
      'Frontend for a real estate discovery platform: server-rendered listings, multi-criteria search and cached REST calls.',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'REST'],
    href: 'https://21estates.com/',
    linkLabel: 'Visit site',
    image: '/work/21estates.jpg',
    imageAlt: '21estates homepage: property search with a villa hero image',
  },
  {
    name: 'MatchIQ',
    blurb:
      'AI football analytics: match JSON in, player heatmaps, passing accuracy and telemetry out, shipped with CI on Railway.',
    stack: ['React', 'FastAPI', 'Railway', 'GitHub Actions'],
    href: 'https://match-iq.up.railway.app/',
    linkLabel: 'Visit site',
    repositoryHref: 'https://github.com/MahmoudElhefnawyy/AI-Football-Analytics-Platform',
    image: '/work/matchiq.jpg',
    imageAlt: 'MatchIQ dashboard: AI-powered match intelligence with a pitch visualisation',
  },
  {
    name: 'SwimO',
    blurb:
      'Training and analytics app for swimmers, with a low-latency FastAPI backend for model inference and CI that enforces lint.',
    stack: ['React', 'TypeScript', 'Tailwind', 'FastAPI'],
    href: 'https://www.devsbase.tech/',
    linkLabel: 'Visit app',
    image: '/work/swimo.jpg',
    imageAlt: 'SwimO app: train, track and achieve your swimming goals',
  },
  {
    name: 'Qorva',
    blurb:
      'Site for an AI research company building hybrid Transformer and Mamba-2 language models from first principles.',
    stack: ['React', 'TypeScript', 'Tailwind', 'LLM research'],
    href: 'https://www.qorva.me/',
    linkLabel: 'Visit site',
    image: '/work/qorva.jpg',
    imageAlt: 'Qorva homepage: Intelligence Reimagined',
  },
];

export type Role = {
  title: string;
  org: string;
  period: string;
  place: string;
  line: string;
};

export const roles: Role[] = [
  {
    title: 'Software Engineer',
    org: 'Gerona',
    period: 'May 2025 - Present',
    place: 'Cairo',
    line: 'Building web applications with React, Node, Express and MongoDB, from responsive frontends to performance and security work.',
  },
  {
    title: 'Freelance Instructor',
    org: 'DEPI',
    period: 'Apr 2026 - Jul 2026',
    place: 'Cairo',
    line: 'Trained 1,000+ people moving from study into paid work on global remote platforms.',
  },
  {
    title: 'Programming Instructor',
    org: 'iSchool',
    period: 'Feb 2025 - Apr 2025',
    place: 'Cairo',
    line: 'Taught programming fundamentals through hands-on, project-based sessions.',
  },
  {
    title: 'Project Coordinator',
    org: 'Nafees',
    period: 'Jan 2024 - May 2024',
    place: 'Cairo',
    line: 'Owned documentation, schedules and milestone tracking across the project lifecycle.',
  },
];

export const stack: { group: string; items: string[] }[] = [
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Zustand', 'HTML5', 'CSS3'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express', 'Python', 'FastAPI', 'REST APIs', 'SQL', 'MongoDB', 'WebSockets'],
  },
  {
    group: 'Cloud & delivery',
    items: ['AWS', 'Docker', 'Huawei Cloud', 'GitHub Actions', 'Railway'],
  },
  {
    group: 'Tooling & practice',
    items: ['Git', 'Jest', 'Component architecture', 'Agile / SDLC', 'Data structures & algorithms'],
  },
];

export const certs: { name: string; issuer: string; date: string }[] = [
  { name: 'Huawei Cloud Developer Associate', issuer: 'Huawei', date: 'Nov 2025' },
  { name: 'AWS Certified Cloud Practitioner', issuer: 'AWS', date: 'Jun 2026' },
];

export const links = {
  email: 'mahmoud.salem.swe@gmail.com',
  github: 'https://github.com/MahmoudElhefnawyy',
  linkedin: 'https://linkedin.com/in/mahmoud-elhefnawy',
  leetcode: 'https://leetcode.com/u/Mahmoud_Elhefnawy',
};

// The hero portrait. To change it, drop a new file at this path (public/hero/portrait.webp)
// and update width/height if the pixel size differs.
export const heroPortrait = {
  src: '/hero/portrait.webp',
  alt: 'Mahmoud Mohamed, headshot',
  width: 600,
  height: 600,
};
