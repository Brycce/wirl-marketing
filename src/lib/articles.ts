// The blog's articles. They are written and approved in the SEO agent (a wirl
// of our own), which lists only what a person has approved, so publishing one
// needs no deploy of this site. Pages are rebuilt from it every five minutes.
// A failed read throws on purpose: Next then keeps the last good page, and a
// build that cannot read the list fails instead of dropping every article.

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

/** The published articles: up to five minutes old, or read now when `fresh`. */
export async function articles({ fresh = false } = {}): Promise<Article[]> {
  const response = await fetch(SOURCE, fresh ? { cache: 'no-store' } : { next: { revalidate: 300 } });
  if (!response.ok) throw new Error(`The article list answered ${response.status}`);
  return ((await response.json()) as { articles: Article[] }).articles;
}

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

export const day = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/Vancouver' });
