export const SITE_URL = 'https://krishnakalluraya.in';

export const siteProfile = {
  name: 'Krishna Kalluraya',
  title: 'Full-Stack MERN Developer',
  email: 'krishnakalluraya61@gmail.com',
  description:
    'Krishna Kalluraya is a full-stack MERN developer building responsive React, Node.js, Express, and MongoDB applications.',
  sameAs: [
    'https://github.com/kmvenkatakrishna',
    'https://www.linkedin.com/in/venkatakrishna-kalluraya-674948188/',
    'https://x.com/krisnakalluraya',
  ],
  knowsAbout: [
    'React',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Mongoose',
    'PostgreSQL',
    'REST APIs',
    'Tailwind CSS',
    'Git',
    'GitHub',
    'Docker',
    'AWS',
    'Vercel',
  ],
};

export const absoluteUrl = (path = '/') => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;
};
