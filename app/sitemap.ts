import type { MetadataRoute } from 'next';
import { blogs, notes, projects } from './data';

const baseUrl = 'https://srijanpokhrel.com.np';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...notes.map((note) => ({
      url: `${baseUrl}/notes/${note.slug}`,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
    ...blogs.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
    ...projects.map((project) => ({
      url: `${baseUrl}/work/${project.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
