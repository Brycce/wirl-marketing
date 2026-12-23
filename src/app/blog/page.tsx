import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import LegalPage from '@/components/home/v2/LegalPage';
import { articles, cover, day, IMAGE } from '@/lib/articles';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Guides to hosting, sharing and securing internal tools built with AI coding agents.',
  alternates: { canonical: '/blog' },
};

export default async function Page() {
  const list = await articles();
  return (
    <LegalPage markdown="# Blog">
      {list.length === 0 && <p>No articles yet.</p>}
      {list.map((a) => {
        const picture = cover(a);
        return (
          <section key={a.slug} className={picture ? 'post pic' : 'post'}>
            {picture && <Image src={picture.src} alt="" {...IMAGE} sizes="(max-width: 640px) 100vw, 240px" />}
            <div>
              <h2><Link href={`/blog/${a.slug}`}>{a.title}</Link></h2>
              <p>{a.description}</p>
              <p className="when">{day(a.first_at)}</p>
            </div>
          </section>
        );
      })}
    </LegalPage>
  );
}
