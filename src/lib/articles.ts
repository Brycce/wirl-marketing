// The blog's articles. They are written and approved in the SEO agent (a wirl
// of our own), which lists only what a person has approved, so publishing one
// needs no deploy of this site. Every visit reads the list, so an article shows
// the moment it is approved.

import { cache } from 'react';
import { connection } from 'next/server';

// ARTICLES_URL points a local build at a sample list.
export const SOURCE = process.env.ARTICLES_URL ?? 'https://oimo--seo-agent.wirl.run/published';

export const SITE = 'https://www.wirl.dev';

export type Article = {
  slug: string;
  title: string;
  description: string;
  /** Markdown, without the title. Its images are written as /images/<id>.jpg. */
  body: string;
  first_at: string;
  updated_at: string;
};

async function read(options: RequestInit): Promise<Article[]> {
  const response = await fetch(SOURCE, options);
  if (!response.ok) throw new Error(`The article list answered ${response.status}`);
  return ((await response.json()) as { articles: Article[] }).articles;
}

/** The published articles as they are now, or a recent copy when the agent does not answer. */
export const articles = cache(async (): Promise<Article[]> => {
  await connection();
  // Read on every visit too, so there is a recent copy to fall back on.
  const kept = read({ next: { revalidate: 300 } });
  kept.catch(() => {});
  return read({ cache: 'no-store', signal: AbortSignal.timeout(3000) }).catch(() => kept);
});

// Every image the agent makes has this size.
export const IMAGE = { width: 1536, height: 1024 };

const IMAGE_PATH = /^\/images\/img_[a-z0-9]{12}\.jpg$/;

/** Where this site serves an article's image, or null for an image that is not the agent's own. */
export const imageSrc = (src: unknown) => (typeof src === 'string' && IMAGE_PATH.test(src) ? `/blog${src}` : null);

/** The article's first image: its card on the blog, and on social sites. */
export function cover({ body }: Article) {
  const [, alt, path] = /!\[([^\]\n]*)\]\(([^)\s]*)\)/.exec(body) ?? [];
  const src = imageSrc(path);
  return src === null ? null : { src, alt };
}

/**
 * The guides an article points to at its end: the three after it in the list,
 * going round, so every article is linked from three others and search engines
 * reach each one from more than the blog's front page.
 */
export function more(list: Article[], slug: string): Article[] {
  const at = list.findIndex((a) => a.slug === slug);
  return [...list.slice(at + 1), ...list.slice(0, at)].slice(0, 3);
}

export const day = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/Vancouver' });
