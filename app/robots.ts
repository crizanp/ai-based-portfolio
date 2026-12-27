import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: 'https://srijanpokhrel.com.np/sitemap.xml',
    host: 'https://srijanpokhrel.com.np',
  };
}
