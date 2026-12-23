import type { MetadataRoute } from 'next';
import { articles } from '@/lib/articles';

// Built on every request. A cached copy is refreshed only after it has been served once more,
// so a crawler that comes once a day would always be handed yesterday's list.
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    { url: 'https://www.wirl.dev', changeFrequency: 'weekly', priority: 1 },
    { url: 'https://www.wirl.dev/pricing', changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://www.wirl.dev/blog', changeFrequency: 'weekly', priority: 0.7 },
    ...(await articles({ fresh: true })).map((a) => ({ url: `https://www.wirl.dev/blog/${a.slug}`, lastModified: new Date(a.updated_at), priority: 0.7 })),
    { url: 'https://www.wirl.dev/terms', changeFrequency: 'yearly', priority: 0.3 },
    { url: 'https://www.wirl.dev/privacy', changeFrequency: 'yearly', priority: 0.3 },
  ];
}
