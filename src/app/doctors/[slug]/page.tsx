import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarClock, CalendarDays, GraduationCap, MapPin, Navigation, Phone, UserRound } from 'lucide-react';
import { doctorProfiles, getDoctorProfile } from '@/data/doctor-profiles';
import { JsonLd } from '@/components/json-ld';
import { BRANCHES, clinic, formatPhoneDisplay, SITE_URL } from '@/data/clinic';

type DoctorPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return doctorProfiles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DoctorPageProps): Promise<Metadata> {
  const doctor = getDoctorProfile((await params).slug);
  if (!doctor) return {};
  const title = `${doctor.englishName} – ${doctor.englishSpecialty} in Mirpur, Dhaka | Ash-Shafi Medical Center`;
  const description = `View ${doctor.englishName}'s qualifications, visiting days, chamber hours and serial booking phone numbers at Ash-Shafi Medical Center, Pallabi, Mirpur, Dhaka.`;
  return {
    title,
    description,
    keywords: [doctor.englishName, `${doctor.englishSpecialty} in Mirpur`, 'doctor in Pallabi', 'doctor in Mirpur 11', 'doctor in Mirpur 12'],
    alternates: { canonical: `/doctors/${doctor.slug}` },
    openGraph: { title, description, type: 'profile' },
  };
}

export default async function DoctorPage({ params }: DoctorPageProps) {
  const doctor = getDoctorProfile((await params).slug);
  if (!doctor) notFound();

  const physicianJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    '@id': `${SITE_URL}/doctors/${doctor.slug}#physician`,
    name: doctor.englishName,
    alternateName: doctor.name,
    url: `${SITE_URL}/doctors/${doctor.slug}`,
    ...(doctor.image ? { image: doctor.image.startsWith('http') ? doctor.image : `${SITE_URL}${doctor.image}` } : {}),
    description: doctor.description,
    medicalSpecialty: doctor.englishSpecialty,
    worksFor: { '@id': clinic.mainBranch.id },
    workLocation: [{ '@id': clinic.mainBranch.id }, { '@id': clinic.secondBranch.id }],
    areaServed: clinic.serviceAreas.map((name) => ({ '@type': 'Place', name })),
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white text-slate-900">
      <JsonLd data={physicianJsonLd} />
      <header className="border-b border-green-100 bg-white/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-5">
          <Link href="/" className="flex items-center gap-2.5 font-bold text-green-950">
            <Image src="/Logo[2].png" alt="Ash-Shafi Medical Center logo" width={40} height={40} />
            <span>Ash-Shafi Medical Center</span>
          </Link>
          <Link
            href="/doctors"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-sm font-bold text-green-800 hover:bg-green-50"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            <span>All doctors</span>
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-6xl px-4 py-8 sm:px-5 sm:py-14">
        <div className="grid overflow-hidden rounded-3xl border border-green-200 bg-white shadow-xl shadow-green-950/5 lg:grid-cols-[360px_1fr]">
          <section
            className="flex min-h-[360px] items-center justify-center bg-gradient-to-br from-green-800 to-emerald-700 p-8"
            aria-label={`${doctor.englishName} profile photo`}
          >
            {doctor.image ? (
              <div className="relative aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-2xl bg-white shadow-2xl">
                <Image
                  src={doctor.image}
                  alt={`${doctor.englishName}, ${doctor.englishSpecialty} at Ash-Shafi Medical Center`}
                  fill
                  className="object-cover"
                  sizes="280px"
                  priority
                />
              </div>
            ) : (
              <div className="flex aspect-[4/5] w-full max-w-[280px] flex-col items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-white shadow-2xl backdrop-blur-sm">
                <div className="mb-5 rounded-full bg-white/20 p-8">
                  <UserRound size={88} strokeWidth={1.25} aria-hidden="true" />
                </div>
                <span className="text-sm font-semibold tracking-wide">Doctor profile photo</span>
                <span className="mt-1 text-xs text-green-100">Available at chamber</span>
              </div>
            )}
          </section>

          <section className="p-6 sm:p-10 lg:p-12">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-green-800 sm:text-sm">
              {doctor.englishSpecialty}
            </p>
            <h1 className="text-3xl font-extrabold leading-tight text-green-950 sm:text-4xl lg:text-5xl">
              {doctor.englishName}
            </h1>
            <p className="mt-2 text-lg font-bold text-slate-700 sm:text-xl">{doctor.name}</p>

            {doctor.registrationNumber && (
              <p className="mt-2 inline-block rounded-lg border border-green-200 bg-green-50 px-3 py-1 text-xs font-bold text-green-900">
                BM&amp;DC Registration: {doctor.registrationNumber}
              </p>
            )}

            <div className="my-6 h-px bg-green-100" />

            {/* Structured Qualification & Schedule Grid */}
            <dl className="grid gap-4 rounded-2xl border border-green-200 bg-green-50/50 p-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-green-900">
                  <GraduationCap size={16} aria-hidden="true" />
                  <span>Qualifications &amp; Experience</span>
                </dt>
                <dd className="mt-1.5 font-bold text-slate-900">{doctor.qualification}</dd>
                <dd className="mt-1 whitespace-pre-line text-sm leading-7 text-slate-700">{doctor.description}</dd>
              </div>

              <div>
                <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-green-900">
                  <CalendarDays size={16} aria-hidden="true" />
                  <span>Visiting Days</span>
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-800">{doctor.visitingDays}</dd>
              </div>

              <div>
                <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-green-900">
                  <CalendarClock size={16} aria-hidden="true" />
                  <span>Chamber Hours</span>
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-800">{doctor.chamberHours}</dd>
              </div>
            </dl>

            {/* Branch Booking Cards */}
            <section className="mt-7 rounded-2xl border border-green-200 bg-green-50/70 p-4 sm:p-6" aria-labelledby="book-serial-heading">
              <div className="mb-4">
                <h2 id="book-serial-heading" className="text-xl font-extrabold text-green-950">
                  Book a serial by phone
                </h2>
                <p className="mt-1 text-sm text-slate-700">
                  Tap a branch number below to open your phone dialer or get Google Maps directions.
                </p>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                {BRANCHES.map((branch) => (
                  <div key={branch.key} className="flex flex-col justify-between rounded-xl border border-green-200 bg-white p-4 shadow-sm">
                    <div className="mb-3 flex items-start gap-2.5">
                      <MapPin className="mt-0.5 shrink-0 text-green-700" size={18} aria-hidden="true" />
                      <div>
                        <h3 className="font-bold text-green-950">{branch.shortTitle}</h3>
                        <p className="mt-0.5 text-xs leading-5 text-slate-600">{branch.shortAddress}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {branch.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone}`}
                          className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-3 py-2.5 font-mono text-sm font-bold text-white transition hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
                        >
                          <Phone size={16} aria-hidden="true" />
                          <span>{formatPhoneDisplay(phone)}</span>
                        </a>
                      ))}
                      <a
                        href={branch.map}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-green-200 bg-green-50/50 px-3 py-2 text-xs font-bold text-green-900 transition hover:bg-green-100"
                      >
                        <Navigation size={14} aria-hidden="true" />
                        <span>Directions (Google Maps)</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </section>
        </div>
      </article>
    </main>
  );
}
