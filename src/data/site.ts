export const site = {
  name: 'Exan Moncher',
  title: 'Exan Moncher – Cybersecurity Portfolio',
  email: 'contact@exanmoncher.com',
  description:
    'Cybersecurity portfolio of Exan Moncher: AAS in Computer Systems Networking (Cybersecurity), SIEM and incident-response labs, NCL 2026, and ISACA and Google certifications.',
  links: {
    linkedin: 'https://www.linkedin.com/in/exan-moncher-88b276103/',
    github: 'https://github.com/Monexan',
    other: [
      {
        label: 'Cyber Skyline (NCL 2026)',
        href: 'https://cyberskyline.com/report/MX06UN9NP1Q0',
      },
    ] as { label: string; href: string }[],
  },
};

// Prefix internal links/assets with the GitHub Pages base path.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}${path.startsWith('/') ? path : '/' + path}`;
