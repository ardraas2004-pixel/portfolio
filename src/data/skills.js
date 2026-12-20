export const STATUS_META = {
  Comfortable: {
    label: 'Comfortable',
    dotClass: 'bg-[var(--soft-lavender)] shadow-[0_0_8px_var(--soft-lavender)]',
    badgeClass:
      'border-[rgb(200_162_255/0.3)] bg-[rgb(155_93_229/0.14)] text-[var(--soft-lavender)]',
  },
  'Currently Learning': {
    label: 'Currently Learning',
    dotClass: 'bg-[var(--champagne-gold)] shadow-[0_0_8px_var(--champagne-gold)]',
    badgeClass:
      'border-[rgb(255_214_165/0.3)] bg-[rgb(255_214_165/0.1)] text-[var(--champagne-gold)]',
  },
}

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'FRONTEND DEVELOPMENT',
    shortLabel: 'Frontend',
    description:
      'Building semantic, responsive and interactive interfaces for the modern web.',
    iconKey: 'code',
    accent: 'lavender',
    layoutSpan: 'full',
    skills: [
      {
        id: 'html',
        name: 'HTML',
        status: 'Comfortable',
        accentColor: '#C8A2FF',
      },
      {
        id: 'css',
        name: 'CSS',
        status: 'Comfortable',
        accentColor: '#9B5DE5',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        status: 'Comfortable',
        accentColor: '#FFD6A5',
      },
      {
        id: 'react',
        name: 'React.js',
        status: 'Comfortable',
        accentColor: '#C8A2FF',
      },
    ],
  },
  {
    id: 'backend',
    title: 'BACKEND DEVELOPMENT',
    shortLabel: 'Backend',
    description:
      'Exploring server-side logic and RESTful APIs with JavaScript runtimes.',
    iconKey: 'server',
    accent: 'pink',
    layoutSpan: 'half',
    skills: [
      {
        id: 'nodejs',
        name: 'Node.js',
        status: 'Currently Learning',
        accentColor: '#C8A2FF',
      },
      {
        id: 'express',
        name: 'Express.js',
        status: 'Currently Learning',
        accentColor: '#F15BB5',
      },
    ],
  },
  {
    id: 'database',
    title: 'DATABASE',
    shortLabel: 'Database',
    description:
      'Learning to organize, store and query data across document and relational databases.',
    iconKey: 'database',
    accent: 'gold',
    layoutSpan: 'half',
    skills: [
      {
        id: 'mongodb',
        name: 'MongoDB',
        status: 'Currently Learning',
        accentColor: '#C8A2FF',
      },

    ],
  },
  {
    id: 'styling',
    title: 'UI AND STYLING',
    shortLabel: 'UI & Styling',
    description:
      'Shaping clean, accessible layouts and reusable visual systems across devices.',
    iconKey: 'palette',
    accent: 'pink',
    layoutSpan: 'three',
    skills: [
      {
        id: 'bootstrap',
        name: 'Bootstrap',
        status: 'Comfortable',
        accentColor: '#9B5DE5',
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        status: 'Comfortable',
        accentColor: '#C8A2FF',
      },
      {
        id: 'mui',
        name: 'Material UI',
        status: 'Currently Learning',
        accentColor: '#F15BB5',
      },
    ],
  },
  {
    id: 'tools',
    title: 'DEVELOPMENT TOOLS',
    shortLabel: 'Tools',
    description:
      'Everyday workflow tools for version control, editing, collaboration and API testing.',
    iconKey: 'wrench',
    accent: 'lavender',
    layoutSpan: 'full',
    skills: [
      {
        id: 'git',
        name: 'Git',
        status: 'Comfortable',
        accentColor: '#F15BB5',
      },
      {
        id: 'github',
        name: 'GitHub',
        status: 'Comfortable',
        accentColor: '#F8F4FC',
      },
      {
        id: 'vscode',
        name: 'VS Code',
        status: 'Comfortable',
        accentColor: '#C8A2FF',
      },

    ],
  },
]

export const SKILL_FILTERS = [
  { id: 'all', label: 'All Skills' },
  ...SKILL_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.shortLabel,
  })),
]
