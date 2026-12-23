import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LegalPage from '@/components/home/v2/LegalPage';
import { articles, day, SITE } from '@/lib/articles';

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

async function find({ params }: Props) {
  const { slug } = await params;
  return (await articles()).find((a) => a.slug === slug) ?? notFound();
}

export async function generateStaticParams() {
  return (await articles()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, title, description, first_at, updated_at } = await find(props);
  const url = `/blog/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title, description, publishedTime: first_at, modifiedTime: updated_at },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function Page(props: Props) {
  const { slug, title, description, body, first_at, updated_at } = await find(props);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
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
      {/* "<" is escaped so no title can close the script element. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </LegalPage>
  );
}
