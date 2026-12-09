export const site = {
  name: 'John Doe',
  title: 'John Doe – Cybersecurity Portfolio',
  email: 'johndoe@example.com',
  description:
    'Cybersecurity student portfolio: coursework, hands-on labs, certifications and reflections.',
  links: {
    linkedin: '', // e.g. 'https://linkedin.com/in/yourname' (leave '' to hide)
    github: '',
    other: [] as { label: string; href: string }[],
  },
};

// Prefix internal links/assets with the GitHub Pages base path.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}${path.startsWith('/') ? path : '/' + path}`;