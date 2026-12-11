"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight, FlaskConical } from 'lucide-react';
import { DoctorListPanel } from '@/components/doctor-list-panel';
import { DiagnosticPackagesSection } from '@/components/diagnostic-packages-section';
import { CLINIC_SERVICES } from '@/data/services';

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
  '/doctors/d13.webp',
  '/doctors/d14.webp',
  '/doctors/d15.webp',
  '/doctors/d16.webp',
  '/doctors/d18.webp',
  '/doctors/d19.webp',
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
      className="group relative h-[380px] w-full overflow-hidden rounded-3xl border border-primary/15 bg-slate-950 shadow-2xl sm:h-[460px] md:h-[520px] lg:h-[580px]"
      onMouseEnter={() => {
        if (timerRef.current) clearInterval(timerRef.current);
      }}
      onMouseLeave={resetTimer}
    >
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

      <div className={`relative h-full w-full transition-opacity duration-300 ${isTransitioning ? 'opacity-30' : 'opacity-100'}`}>
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <Image
            src={doctorImages[index]}
            alt=""
            fill
            style={{ objectFit: 'cover' }}
            className="scale-105 opacity-40 blur-2xl"
          />
        </div>

        <div className="relative z-10 h-full w-full">
          <Image
            src={doctorImages[index]}
            alt={`Ash-Shafi Medical Center specialist doctor profile card ${index + 1}`}
            fill
            style={{ objectFit: 'contain' }}
            sizes="(max-width: 768px) 100vw, 42vw"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handlePrev}
        className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-primary/20 bg-white/90 text-slate-900 shadow-lg transition-all hover:bg-primary hover:text-white"
        aria-label="Previous doctor card"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-primary/20 bg-white/90 text-slate-900 shadow-lg transition-all hover:bg-primary hover:text-white"
        aria-label="Next doctor card"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}

const ServicesSection = () => {
  return (
    <section id="services" className="scroll-mt-24 bg-gradient-to-b from-background via-muted/20 to-background py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Doctor Directory Section */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-3 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-primary sm:text-sm">
            Specialist Doctor Directory
          </span>
          <h2 className="font-headline text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            আমাদের বিশেষজ্ঞ ডাক্তারগণ
          </h2>
          <p className="mt-3 text-sm text-slate-700 sm:text-base">
            Review doctor qualifications, visiting days, chamber hours, and tap to call for an appointment serial.
          </p>
          <div className="mx-auto mt-4 h-1.5 w-20 rounded-full bg-primary" />
        </div>

        <div className="mx-auto mb-16 grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="order-2 w-full space-y-4 lg:order-1 lg:col-span-7">
            <DoctorListPanel />
          </div>

          <div className="order-1 w-full lg:sticky lg:top-24 lg:order-2 lg:col-span-5">
            <div className="relative rounded-[32px] bg-gradient-to-tr from-primary/20 via-transparent to-primary/5 p-1">
              <DoctorSlideshow />
            </div>
            <div className="mt-4 text-center">
              <Link
                href="/doctors"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-primary/30 bg-white px-5 py-2.5 text-sm font-bold text-primary shadow-sm transition-colors hover:bg-primary/5"
              >
                <span>Open Full Doctors &amp; Schedule Page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Dedicated Major Service Pages Grid */}
        <div className="mx-auto my-14 max-w-6xl">
          <div className="mb-8 text-center">
            <span className="mb-2 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              Diagnostic &amp; Clinical Services
            </span>
            <h2 className="font-headline text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Explore Our Major Medical Services
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CLINIC_SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-primary/15 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-primary">{service.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-green-800">{service.bnTitle}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{service.shortDesc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                  <span>View service details</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <DiagnosticPackagesSection />

        {/* CTA Link to Lab Test Rate Chart */}
        <div className="flex justify-center pt-4">
          <Link
            href="/tests"
            className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-3.5 text-center text-sm font-bold text-white shadow-lg transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 sm:text-base"
          >
            <FlaskConical className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>ল্যাব টেস্ট এবং ফি সম্পর্কে বিস্তারিত জানতে এখানে ক্লিক করুন</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
