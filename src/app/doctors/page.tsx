import type { Metadata } from 'next';
import { DoctorsPageClient } from '@/components/doctors-page-client';
import { SITE_URL } from '@/data/clinic';

export const metadata: Metadata = {
  title: 'Specialist Doctors & Chamber Schedules in Pallabi, Mirpur | Ash-Shafi Medical Center',
  description:
    'Browse specialist doctors by department, qualifications, visiting days, chamber hours, and direct serial phone numbers at Ash-Shafi Medical Center in Pallabi, Mirpur, Dhaka.',
  alternates: { canonical: '/doctors' },
  openGraph: {
    title: 'Specialist Doctors & Schedules | Ash-Shafi Medical Center',
    description:
      'Find Medicine, Gynecology, Pediatrics, Cardiology, Orthopedics, ENT and Dermatology specialists in Pallabi, Mirpur 11, 11.5 & 12.',
    url: `${SITE_URL}/doctors`,
    type: 'website',
  },
};

export default function DoctorsPage() {
  return <DoctorsPageClient />;
}
