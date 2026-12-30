import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LegalPage from '@/components/home/v2/LegalPage';
import { articles, cover, day, IMAGE, more, SITE } from '@/lib/articles';

type Props = { params: Promise<{ slug: string }> };

async function find({ params }: Props) {
  const { slug } = await params;
  return (await articles()).find((a) => a.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const article = await find(props);
  const { slug, title, description, first_at, updated_at } = article;
  const picture = cover(article);
  // Naming any openGraph field drops the site's own card, so it is named again for an article with no image.
  const images = [picture ? { url: picture.src, alt: picture.alt, ...IMAGE } : '/opengraph-image'];
  const url = `/blog/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title, description, publishedTime: first_at, modifiedTime: updated_at, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export default async function Page(props: Props) {
  const article = await find(props);
  const { slug, title, description, body, first_at, updated_at } = article;
  const picture = cover(article);
  const others = more(await articles(), slug);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    ...(picture && { image: `${SITE}${picture.src}` }),
    datePublished: first_at,
    dateModified: updated_at,
    mainEntityOfPage: `${SITE}/blog/${slug}`,
    author: { '@type': 'Organization', name: 'Wirl', url: SITE },
    publisher: { '@type': 'Organization', name: 'Wirl', url: SITE },
  };
  return (
    <LegalPage
      markdown={body}
      head={<><h1>{title}</h1><p className="when">Updated {day(updated_at)}</p></>}
    >
      {others.length > 0 && (
        <>
          <h2>More guides</h2>
          <ul>
            {others.map((a) => (
              <li key={a.slug}><Link href={`/blog/${a.slug}`}>{a.title}</Link></li>
            ))}
          </ul>
        </>
      )}
      {/* "<" is escaped so no title can close the script element. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </LegalPage>
  );
}
