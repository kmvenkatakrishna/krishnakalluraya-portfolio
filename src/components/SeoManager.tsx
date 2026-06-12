import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { projects } from '@/data/projects';
import { getPostBySlug } from '@/lib/blog';
import { absoluteUrl, siteProfile, SITE_URL } from '@/lib/site';

type SeoData = {
  title: string;
  description: string;
  canonicalPath: string;
  type?: 'website' | 'article' | 'profile';
  robots?: string;
  schema?: Record<string, unknown>[];
};

const personSchema = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#krishna-kalluraya`,
  name: siteProfile.name,
  url: SITE_URL,
  email: `mailto:${siteProfile.email}`,
  jobTitle: siteProfile.title,
  description: siteProfile.description,
  knowsAbout: siteProfile.knowsAbout,
  sameAs: siteProfile.sameAs,
};

const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Krishna Kalluraya Portfolio',
  url: SITE_URL,
  publisher: { '@id': `${SITE_URL}/#krishna-kalluraya` },
};

const breadcrumbSchema = (items: Array<{ name: string; path: string }>) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

const setMeta = (selector: string, attributes: Record<string, string>) => {
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
};

const setLink = (rel: string, href: string) => {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement('link');
    element.rel = rel;
    document.head.appendChild(element);
  }

  element.href = href;
};

const getSeoData = (pathname: string): SeoData => {
  const cleanPath = pathname.replace(/\/$/, '') || '/';
  const projectMatch = cleanPath.match(/^\/projects\/([^/]+)$/);
  const blogMatch = cleanPath.match(/^\/blog\/([^/]+)$/);

  if (projectMatch) {
    const project = projects.find((item) => item.id === projectMatch[1]);

    if (project) {
      return {
        title: `${project.title} | Project by Krishna Kalluraya`,
        description: `${project.shortDescription} Built by Krishna Kalluraya using ${project.tech.join(', ')}.`,
        canonicalPath: `/projects/${project.id}`,
        schema: [
          personSchema,
          {
            '@type': 'CreativeWork',
            name: project.title,
            url: absoluteUrl(`/projects/${project.id}`),
            description: project.longDescription,
            creator: { '@id': `${SITE_URL}/#krishna-kalluraya` },
            keywords: project.tech,
            sameAs: project.demo ? [project.demo] : undefined,
          },
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Projects', path: '/projects' },
            { name: project.title, path: `/projects/${project.id}` },
          ]),
        ],
      };
    }
  }

  if (blogMatch) {
    const post = getPostBySlug(blogMatch[1]);

    if (post) {
      return {
        title: `${post.title} | Krishna Kalluraya`,
        description: post.excerpt,
        canonicalPath: `/blog/${post.slug}`,
        type: 'article',
        schema: [
          personSchema,
          {
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            dateModified: post.date,
            author: { '@id': `${SITE_URL}/#krishna-kalluraya` },
            publisher: { '@id': `${SITE_URL}/#krishna-kalluraya` },
            mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
          },
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ],
      };
    }
  }

  const routes: Record<string, SeoData> = {
    '/': {
      title: 'Krishna Kalluraya | Full-Stack MERN Developer Portfolio',
      description: siteProfile.description,
      canonicalPath: '/',
      type: 'profile',
      schema: [
        websiteSchema,
        {
          '@type': 'ProfilePage',
          name: 'Krishna Kalluraya Portfolio',
          url: absoluteUrl('/'),
          mainEntity: personSchema,
        },
      ],
    },
    '/about': {
      title: 'About Krishna Kalluraya | Full-Stack MERN Developer',
      description:
        'Learn about Krishna Kalluraya, a full-stack MERN developer focused on React, Node.js, Express, MongoDB, TypeScript, and scalable web applications.',
      canonicalPath: '/about',
      type: 'profile',
      schema: [personSchema, breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])],
    },
    '/projects': {
      title: 'Projects by Krishna Kalluraya | MERN Portfolio',
      description:
        'Explore full-stack projects by Krishna Kalluraya, including Kalluraya Hotels, Lakrysha Wear, and the GPracta website.',
      canonicalPath: '/projects',
      schema: [personSchema, breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }])],
    },
    '/skills': {
      title: 'Krishna Kalluraya Skills | React, Node.js, MongoDB',
      description:
        'Technical skills of Krishna Kalluraya across frontend, backend, databases, cloud tooling, React, Node.js, Express, MongoDB, and TypeScript.',
      canonicalPath: '/skills',
      schema: [personSchema, breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Skills', path: '/skills' }])],
    },
    '/blog': {
      title: 'Krishna Kalluraya Blog | Full-Stack Development Notes',
      description:
        'Articles and notes from Krishna Kalluraya about full-stack development, MERN projects, React, Node.js, and portfolio case studies.',
      canonicalPath: '/blog',
      schema: [personSchema, breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])],
    },
    '/contact': {
      title: 'Contact Krishna Kalluraya | Full-Stack MERN Developer',
      description:
        'Contact Krishna Kalluraya for full-stack MERN development work, React projects, Node.js APIs, and web application collaboration.',
      canonicalPath: '/contact',
      schema: [personSchema, breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])],
    },
  };

  return (
    routes[cleanPath] ?? {
      title: 'Page Not Found | Krishna Kalluraya',
      description: 'The requested page could not be found on Krishna Kalluraya portfolio.',
      canonicalPath: cleanPath,
      robots: 'noindex, follow',
    }
  );
};

const SeoManager = () => {
  const location = useLocation();
  const seo = useMemo(() => getSeoData(location.pathname), [location.pathname]);

  useEffect(() => {
    const canonicalUrl = absoluteUrl(seo.canonicalPath);

    document.title = seo.title;
    setLink('canonical', canonicalUrl);

    setMeta('meta[name="description"]', { name: 'description', content: seo.description });
    setMeta('meta[name="author"]', { name: 'author', content: siteProfile.name });
    setMeta('meta[name="robots"]', { name: 'robots', content: seo.robots ?? 'index, follow, max-image-preview:large' });

    setMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title });
    setMeta('meta[property="og:description"]', { property: 'og:description', content: seo.description });
    setMeta('meta[property="og:type"]', { property: 'og:type', content: seo.type ?? 'website' });
    setMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    setMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: 'Krishna Kalluraya Portfolio' });

    setMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary' });
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.title });
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: seo.description });

    document.querySelectorAll('script[data-seo-jsonld="true"]').forEach((element) => element.remove());

    if (seo.schema?.length) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.seoJsonld = 'true';
      script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': seo.schema });
      document.head.appendChild(script);
    }
  }, [seo]);

  return null;
};

export default SeoManager;
