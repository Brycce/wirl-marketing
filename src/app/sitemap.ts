import type { MetadataRoute } from 'next';
import { articles } from '@/lib/articles';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  return [
    { url: 'https://www.wirl.dev', lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: 'https://www.wirl.dev/pricing', lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://www.wirl.dev/blog', lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    ...(await articles()).map((a) => ({ url: `https://www.wirl.dev/blog/${a.slug}`, lastModified: new Date(a.updated_at), priority: 0.7 })),
    { url: 'https://www.wirl.dev/terms', lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: 'https://www.wirl.dev/privacy', lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
