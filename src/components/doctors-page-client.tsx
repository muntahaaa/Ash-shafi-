"use client";

import { useMemo, useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Mail, ChevronLeft, ChevronRight, Phone, Home } from 'lucide-react';
import { DoctorListPanel } from '@/components/doctor-list-panel';
import { DiagnosticPackagesSection } from '@/components/diagnostic-packages-section';
import { PATHOLOGICAL_TESTS } from '@/data/tests';
import { BRANCHES, clinic, formatPhoneDisplay } from '@/data/clinic';

const doctorImages = [
  '/doctors/d1.webp',
  '/doctors/d2.webp',
  '/doctors/d3.webp',
  '/doctors/d4.webp',
  '/doctors/d5.webp',
  '/doctors/d6.webp',
  '/doctors/d7.webp',
  '/doctors/d8.webp',
  '/doctors/d9.webp',
  '/doctors/d10.webp',
  '/doctors/d11.webp',
  '/doctors/d12.webp',
];

function DoctorSlideshow() {
  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      handleNext();
    }, 4500);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleNext = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % doctorImages.length);
      setIsTransitioning(false);
    }, 250);
  };

  const handlePrev = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setIndex((prev) => (prev - 1 + doctorImages.length) % doctorImages.length);
      setIsTransitioning(false);
    }, 250);
  };

  return (
    <div
      className="group relative h-[380px] w-full overflow-hidden rounded-3xl border border-green-500/15 bg-slate-950 shadow-2xl sm:h-[460px] md:h-[520px] lg:h-[580px]"
      onMouseEnter={() => {
        if (timerRef.current) clearInterval(timerRef.current);
      }}
      onMouseLeave={resetTimer}
    >
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

      <div className={`relative h-full w-full transition-opacity duration-300 ${isTransitioning ? 'opacity-30' : 'opacity-100'}`}>
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <Image src={doctorImages[index]} alt="" fill style={{ objectFit: 'cover' }} className="scale-105 opacity-40 blur-2xl" />
        </div>

        <div className="relative z-10 h-full w-full">
          <Image
            src={doctorImages[index]}
            alt={`Ash-Shafi Medical Center doctor profile card ${index + 1}`}
            fill
            style={{ objectFit: 'contain' }}
            sizes="(max-width: 768px) 100vw, 42vw"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handlePrev}
        className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-green-500/20 bg-white/90 text-slate-900 shadow-lg transition-all hover:bg-green-700 hover:text-white"
        aria-label="Previous doctor profile"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-green-500/20 bg-white/90 text-slate-900 shadow-lg transition-all hover:bg-green-700 hover:text-white"
        aria-label="Next doctor profile"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}

export function DoctorsPageClient() {
  const [search, setSearch] = useState('');

  const filteredTests = useMemo(() => {
    return PATHOLOGICAL_TESTS.filter((test) => test.name.toLowerCase().includes(search.toLowerCase()));
  }, [search]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Booking Bar */}
      <header className="sticky top-0 z-50 border-b border-green-600/30 bg-green-800 px-4 py-3 text-white shadow-lg">
        <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 lg:flex-row">
          <div className="flex w-full items-center justify-between gap-3 lg:w-auto">
            <Link href="/" className="flex items-center gap-2.5 font-bold hover:opacity-90">
              <Image src="/Logo[2].png" alt="Ash-Shafi Medical Center logo" width={38} height={38} className="h-9 w-9 shrink-0" />
              <span className="text-sm sm:text-base">Ash-Shafi Medical Center</span>
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-green-900 lg:hidden"
            >
              <Home size={14} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {BRANCHES.map((branch) => (
              <a
                key={branch.key}
                href={`tel:${branch.phones[0]}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold hover:bg-white/20"
              >
                <Phone size={13} aria-hidden="true" />
                <span>{branch.label}: {formatPhoneDisplay(branch.phones[0])}</span>
              </a>
            ))}
            <Link
              href="/"
              className="hidden min-h-[44px] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-green-900 hover:bg-green-50 lg:inline-flex"
            >
              <Home size={14} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <section className="mb-16">
          <h1 className="mb-2 text-center text-3xl font-extrabold text-green-950 sm:text-4xl">
            Specialist Doctors &amp; Chamber Schedule
          </h1>
          <p className="mb-3 text-center text-base font-semibold text-green-800">
            {clinic.taglineBn}
          </p>
          <p className="mx-auto mb-8 max-w-2xl text-center text-sm text-slate-700">
            Find specialist doctor qualifications, visiting days, chamber hours, and tap any serial number to call directly.
          </p>

          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="order-2 w-full space-y-4 lg:order-1 lg:col-span-7">
              <DoctorListPanel />
            </div>

            <div className="order-1 w-full lg:sticky lg:top-24 lg:order-2 lg:col-span-5">
              <div className="relative rounded-[32px] bg-gradient-to-tr from-green-500/20 via-transparent to-green-500/5 p-1">
                <DoctorSlideshow />
              </div>
            </div>
          </div>
        </section>

        <DiagnosticPackagesSection />

        {/* Pathological Test Section */}
        <section className="mx-auto mb-16 max-w-4xl">
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
            <div className="bg-green-800 p-6 text-center text-white">
              <h2 className="text-2xl font-bold">ল্যাব টেস্ট রেট চার্ট (Pathological Tests)</h2>
              <p className="mt-1 text-sm text-green-100">আশ-শাফি মেডিকেল সেন্টার</p>
            </div>

            <div className="p-6">
              <div className="relative mb-6">
                <label htmlFor="doctors-page-test-search" className="sr-only">
                  Search pathological tests
                </label>
                <input
                  id="doctors-page-test-search"
                  type="search"
                  placeholder="টেস্টের নাম দিয়ে খুঁজুন..."
                  className="min-h-[46px] w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-500/30"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <svg className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="border-b-2 border-gray-200">
                    <tr>
                      <th className="pb-4 font-bold text-gray-800">টেস্টের নাম (Test Name)</th>
                      <th className="pb-4 text-right font-bold text-gray-800">ফি (Tk)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredTests.map((test, i) => (
                      <tr key={i} className="transition-colors hover:bg-green-50">
                        <td className="py-4 pr-4 text-sm text-gray-700">{test.name}</td>
                        <td className="py-4 text-right text-sm font-bold text-green-700">৳{test.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredTests.length === 0 && (
                  <p className="py-10 text-center italic text-gray-500">দুঃখিত, কোনো টেস্ট পাওয়া যায়নি।</p>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="doctors-footer" className="mt-16 border-t border-green-800 bg-gradient-to-br from-green-950 to-green-900 py-14 text-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-10 grid items-start gap-10 md:grid-cols-2">
            <div className="space-y-5">
              <h2 className="border-b border-green-800/60 pb-2 font-headline text-xl font-bold">আমাদের শাখাসমূহ (Locations)</h2>
              {BRANCHES.map((branch) => (
                <div key={branch.key} className="flex items-start gap-3.5 text-green-100">
                  <MapPin size={18} className="mt-1 shrink-0 text-green-300" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold text-white">{branch.shortTitle}</h3>
                    <p className="text-sm">{branch.fullAddress}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {branch.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone}`}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-green-800/60 px-3 py-2 font-mono text-xs font-bold text-green-100 hover:bg-green-700 hover:text-white"
                        >
                          {formatPhoneDisplay(phone)}
                        </a>
                      ))}
                      <a
                        href={branch.map}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center rounded-lg border border-green-700 px-3 py-2 text-xs font-semibold text-green-200 hover:bg-green-800 hover:text-white"
                      >
                        Google Maps ↗
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="border-b border-green-800/60 pb-2 font-headline text-xl font-bold">যোগাযোগ ও অনলাইন বুকিং</h2>
              <div className="flex flex-col gap-3">
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-600"
                >
                  <span>WhatsApp Serial Booking: {formatPhoneDisplay(clinic.whatsappNumber)}</span>
                </a>
                <a
                  href={`mailto:${clinic.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm text-green-200 underline hover:text-white"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>{clinic.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-green-800/60 pt-6 text-center text-xs text-green-200">
            <p>&copy; {new Date().getFullYear()} {clinic.name}. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
