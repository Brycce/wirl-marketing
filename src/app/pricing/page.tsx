import type { Metadata } from 'next';
import PricingPage from '@/components/home/v2/PricingPage';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Wirl Pro is $250 a month for the whole workspace: unlimited builders, viewers and tools, 20,000 AI credits a month, and the first month free.',
  alternates: { canonical: '/pricing' },
};

export default function Page() {
  return <PricingPage />;
}
