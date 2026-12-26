export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export interface ProjectItem {
  name: string;
  year: string;
  summary: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  organizationUrl?: string;
  summary?: string;
  highlights?: string[];
}

export interface StackGroup {
  category: string;
  items: string[];
}

export interface ProfileData {
  name: string;
  role: string;
  location: string;
  timezone: string;
  email: string;
  avatar: string;
  availability: string;
  headline: string;
  bio: string[];
  socials: SocialLink[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  stack: StackGroup[];
}

/**
 * Single source of truth for the personal site.
 * Synced with LinkedIn: https://www.linkedin.com/in/dikihamdani/
 */
export const profile: ProfileData = {
  name: 'Diki Hamdani',
  role: 'Senior ERP Software Developer at HashMicro',
  location: 'Tasikmalaya, West Java, Indonesia',
  timezone: 'Asia/Jakarta',
  email: 'dikihamdani.id@gmail.com',
  avatar: '/avatar.jpg',
  availability: 'Open to technical discussions, advisory & collaboration',
  headline:
    'Senior software developer building enterprise ERP systems, Python backends, and production AI orchestration workflows.',
  bio: [
    'At HashMicro, I engineer multi-country HRM and Accounting localizations for Singapore, the Philippines, and Malaysia alongside core ERP products built with Python, Django, PostgreSQL, and Vue.js.',
    'Beyond enterprise backend engineering, I am proficient in AI orchestration—designing multi-agent workflows, LLM pipelines, tool calling, and structured automation that integrate reliably into production systems.',
  ],
  socials: [
    {
      label: 'LinkedIn',
      handle: 'in/dikihamdani',
      href: 'https://www.linkedin.com/in/dikihamdani/',
    },
    {
      label: 'GitHub',
      handle: '@Dikihmd01',
      href: 'https://github.com/Dikihmd01',
    },
    {
      label: 'X / Twitter',
      handle: '@IamDHamd',
      href: 'https://x.com/IamDHamd',
    },
    {
      label: 'Telegram',
      handle: '@GeekmanHere',
      href: 'https://t.me/GeekmanHere',
    },
  ],
  projects: [
    {
      name: 'Halal Product Analyzer',
      year: '2025',
      summary:
        'Vision-powered web service that reads food packaging labels, extracts ingredient lists, flags questionable additives or E-codes, and assesses halal compliance.',
      stack: ['Python', 'Flask', 'Gemini API'],
      repoUrl: 'https://github.com/Dikihmd01/Halal-Product-Analyzer',
    },
    {
      name: 'Quran API',
      year: '2024',
      summary:
        'Fast, cached REST API serving structured Quranic data with automated crawler pipelines and clean JSON endpoints deployed on Vercel.',
      stack: ['TypeScript', 'Next.js', 'REST API'],
      repoUrl: 'https://github.com/Dikihmd01/quran-api',
      liveUrl: 'https://quran-api-five-lac.vercel.app/api',
    },
    {
      name: 'DjNext Campaign Manager',
      year: '2024',
      summary:
        'Full-stack campaign management system pairing a Django REST Framework backend and Cloudinary media pipeline with a Next.js interface.',
      stack: ['Django REST', 'Next.js', 'Cloudinary'],
      repoUrl:
        'https://github.com/Dikihmd01/DjNext-Simple-Campaign-Management-System',
    },
  ],
  experience: [
    {
      period: 'Dec 2026 — Present',
      role: 'Senior ERP Software Developer',
      organization: 'HashMicro',
      organizationUrl: 'https://www.hashmicro.com/',
      summary:
        'Leading architecture, technical quality, and cross-module development across HashMicro’s enterprise ERP suite.',
    },
    {
      period: 'Jan 2023 — Dec 2026',
      role: 'ERP Software Developer',
      organization: 'HashMicro',
      organizationUrl: 'https://www.hashmicro.com/',
      highlights: [
        'Engineered and maintained international HRM and Accounting localizations for Singapore, the Philippines, and Malaysia to support regional payroll, tax, and regulatory compliance.',
        'Developed, customized, and maintained core ERP products spanning HR, School, Rental, Hotel, Booking, and After Sales Management.',
        'Partnered with product and QA teams to resolve production issues, optimize PostgreSQL queries, and improve module stability using Python and Django.',
      ],
    },
    {
      period: 'Aug 2022 — Dec 2022',
      role: 'ERP Software Programmer Intern',
      organization: 'HashMicro',
      organizationUrl: 'https://www.hashmicro.com/',
      summary:
        'Supported core ERP module development, customization, and bug resolution using Python and PostgreSQL.',
    },
    {
      period: 'Feb 2023 — Jul 2023',
      role: 'Machine Learning Mentor',
      organization: 'Bangkit Academy (Google, Tokopedia, Gojek & Traveloka)',
      summary:
        'Mentored Machine Learning cohort students on deep learning workflows, technical problem-solving, and capstone project delivery.',
    },
    {
      period: 'Feb 2022 — Jul 2022',
      role: 'Machine Learning Cohort',
      organization: 'Bangkit Academy (Google, Tokopedia, Gojek & Traveloka)',
      summary:
        'Earned the TensorFlow Developer Certificate, completed all mandatory machine learning tracks, and shipped a final capstone project.',
    },
    {
      period: 'Sep 2018 — Dec 2018',
      role: 'Web Developer',
      organization: 'PT Industri Telekomunikasi Indonesia (Persero) / PT INTI',
      summary:
        'Built web applications with Python, Django, Bootstrap, and React, and developed Django REST Framework APIs for web and mobile integration.',
    },
  ],
  stack: [
    {
      category: 'Backend & ERP',
      items: ['Python', 'Django', 'Django REST Framework', 'Flask', 'Odoo / ERP Systems', 'PostgreSQL'],
    },
    {
      category: 'AI Orchestration',
      items: ['Multi-Agent Workflows', 'LLM Pipelines', 'Tool Calling', 'Gemini API', 'TensorFlow', 'Structured Outputs'],
    },
    {
      category: 'Frontend',
      items: ['JavaScript', 'TypeScript', 'Vue.js', 'React', 'Next.js', 'Tailwind CSS'],
    },
    {
      category: 'Infrastructure',
      items: ['REST Architecture', 'Query Optimization', 'Git', 'Docker', 'Vercel'],
    },
  ],
};
