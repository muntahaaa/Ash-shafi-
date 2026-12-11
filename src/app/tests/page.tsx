import type { Metadata } from 'next';
import { TestsPageClient } from '@/components/tests-page-client';
import { SITE_URL } from '@/data/clinic';

export const metadata: Metadata = {
  title: 'Pathological Lab Test Rate Chart & Health Packages | Ash-Shafi Medical Center',
  description:
    'Search blood test prices, pathology fee charts, and discounted diagnostic health checkup packages at Ash-Shafi Medical Center in Pallabi, Mirpur, Dhaka.',
  alternates: { canonical: '/tests' },
  openGraph: {
    title: 'Lab Test Rate Chart & Health Packages | Ash-Shafi Medical Center',
    description:
      'View transparent diagnostic lab test prices and health checkup packages in Pallabi, Mirpur 11, 11.5 & 12.',
    url: `${SITE_URL}/tests`,
    type: 'website',
  },
};

export default function TestsPage() {
  return <TestsPageClient />;
}
