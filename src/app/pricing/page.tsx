import type { Metadata } from 'next';
import PricingPage from '@/components/home/v2/PricingPage';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Wirl is free to build on and free to view. Pro is $25 a month for each person who builds, with unlimited shared tools and 2,000 credits a builder.',
  alternates: { canonical: '/pricing' },
};

export default function Page() {
  return <PricingPage />;
}
