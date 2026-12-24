import type { ImgHTMLAttributes } from 'react';

export const heroPoster = '/img/pexels-best-safari-insights-2159031159-35751549.webp';
export const backwatersPoster = '/img/pexels-ashwani-sharma-2153169983-35486562.webp';
export const footerPhoto = '/img/pexels-uday-kiran-38711535-8509294.webp';
export const mobileMedia = '(max-width: 767px)';

/** The production build generates smaller WebP variants for narrow screens. */
export default function ResponsivePhoto({ src, ...props }: ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  return (
    <picture className="contents">
      {!import.meta.env?.DEV && <source media={mobileMedia} srcSet={`/mobile${src}`} />}
      <img src={src} {...props} />
    </picture>
  );
}
