import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Metadata } from 'next';
import LegalPage from '@/components/home/v2/LegalPage';

// The document lives in the repo as Markdown and is read once at build time.
export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Support',
  description: 'How to get help with Wirl.',
  alternates: { canonical: '/support' },
};

export default async function Page() {
  const markdown = await readFile(path.join(process.cwd(), 'src/content/support.md'), 'utf8');
  return <LegalPage markdown={markdown} />;
}
