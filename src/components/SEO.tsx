import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageHead } from '../lib/siteSeo';

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, canonical, meta, schemas } = getPageHead(pathname);
    const tags = document.createDocumentFragment();
    const append = (element: HTMLElement) => {
      element.setAttribute('data-page-seo', '');
      tags.appendChild(element);
    };

    if (canonical) {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = canonical;
      append(link);
    }

    for (const { content, ...attributes } of meta) {
      const tag = document.createElement('meta');
      tag.content = content;
      for (const [name, value] of Object.entries(attributes)) tag.setAttribute(name, value);
      append(tag);
    }

    for (const schema of schemas) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      append(script);
    }

    document.title = title;
    document.head.querySelectorAll('[data-page-seo]').forEach(tag => tag.remove());
    document.head.appendChild(tags);
  }, [pathname]);

  return null;
}
