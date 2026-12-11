import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Stethoscope, MapPin, FlaskConical, PackageCheck, Clock, ArrowRight } from 'lucide-react';
import { clinic } from '@/data/clinic';

const quickServiceCards = [
  {
    title: 'Doctor Consultation',
    bnTitle: 'বিশেষজ্ঞ ডাক্তার পরামর্শ',
    ctaLabel: 'Browse doctors',
    href: '#services',
    icon: Stethoscope,
    cardTone: 'border-emerald-300 bg-gradient-to-br from-emerald-50 via-white to-green-50/70 hover:border-emerald-600 hover:shadow-emerald-900/10',
    iconTone: 'bg-emerald-700 text-white group-hover:bg-emerald-800',
    badgeTone: 'text-emerald-800 bg-emerald-100',
  },
  {
    title: 'Diagnostic Services',
    bnTitle: 'ল্যাব টেস্ট ও ডায়াগনস্টিকস',
    ctaLabel: 'View test rates',
    href: '/tests#pathological-tests',
    icon: FlaskConical,
    cardTone: 'border-teal-300 bg-gradient-to-br from-teal-50 via-white to-cyan-50/70 hover:border-teal-600 hover:shadow-teal-900/10',
    iconTone: 'bg-teal-700 text-white group-hover:bg-teal-800',
    badgeTone: 'text-teal-900 bg-teal-100',
  },
  {
    title: 'Health Packages',
    bnTitle: 'সাশ্রয়ী স্বাস্থ্য প্যাকেজ',
    ctaLabel: 'Compare packages',
    href: '#diagnostic-packages',
    icon: PackageCheck,
    cardTone: 'border-green-300 bg-gradient-to-br from-lime-50/70 via-white to-green-50 hover:border-green-700 hover:shadow-green-900/10',
    iconTone: 'bg-green-700 text-white group-hover:bg-green-800',
    badgeTone: 'text-green-900 bg-green-100',
  },
  /*{
    title: 'Doctor Schedule',
    bnTitle: 'ডাক্তারদের সময়সূচি',
    href: '/doctors',
    icon: CalendarClock,
  },*/
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="w-full bg-gradient-to-b from-primary/10 via-primary/[0.03] to-transparent py-8 md:py-14"
    >
      <div className="container mx-auto max-w-6xl px-4">
        {/* Hero Header */}
        <div className="mx-auto mb-8 max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/90 px-4 py-1.5 text-xs font-bold text-primary shadow-sm sm:text-sm">
            <Clock size={15} aria-hidden="true" />
            <span>Open Daily: {clinic.hoursEn}</span>
          </div>

          <h1 className="mb-3 font-headline text-3xl font-extrabold tracking-tight text-green-950 sm:text-4xl md:text-5xl">
            Ash-Shafi Medical Center
          </h1>

          <p className="mx-auto mb-3 max-w-2xl text-xl font-bold text-primary md:text-2xl">
            {clinic.taglineBn}
          </p>

          <p className="mx-auto max-w-2xl text-sm font-semibold text-slate-700 sm:text-base">
            Specialist Doctors · Diagnostic Services · Pallabi, Mirpur 11, 11.5 &amp; 12, Dhaka
          </p>

          {/* Primary Three Hero Actions */}
          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={`tel:${clinic.primaryPhone}`}
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Phone size={19} aria-hidden="true" />
              <span>Call Now ({clinic.primaryPhoneDisplay})</span>
            </a>

            <a
              href="#services"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl border-2 border-primary bg-white px-7 py-3.5 text-base font-bold text-primary shadow-sm transition-all hover:bg-primary/5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Stethoscope size={19} aria-hidden="true" />
              <span>Find a Doctor</span>
            </a>

            <a
              href="#branches"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-base font-bold text-slate-800 shadow-sm transition-all hover:border-primary hover:bg-slate-50 hover:text-primary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <MapPin size={19} aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Cover Image */}
        <div className="mx-auto mb-8 max-w-4xl">
          <div className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-black/5 shadow-xl">
            <Image
              src="/header/ash-shafi-cover.webp"
              alt="Ash-Shafi Medical Center Main Branch building in Pallabi, Mirpur 11.5 with hotline numbers +880 1346-694684 and +880 1992-568186"
              width={1440}
              height={617}
              sizes="(max-width: 768px) calc(100vw - 32px), 896px"
              className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
              priority
            />
          </div>
        </div>

        {/* Find the Right Service Shortcuts */}
        <div
          id="find-service"
          className="mx-auto max-w-5xl scroll-mt-24 rounded-3xl border border-primary/20 bg-white/95 p-4 shadow-lg shadow-primary/5 sm:p-6"
        >
          <div className="mb-4 text-center sm:mb-5">
            
            <h2 className="font-headline text-lg font-extrabold text-slate-900 sm:text-xl">
              Find the right service · প্রয়োজনীয় সেবা বেছে নিন
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-4">
            {quickServiceCards.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`group flex min-h-[84px] items-center justify-between gap-3.5 rounded-2xl border-2 p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/35 ${item.cardTone}`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105 ${item.iconTone}`}
                    >
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-base font-extrabold leading-snug text-slate-900">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold leading-snug text-slate-700">
                        {item.bnTitle}
                      </p>
                      <span
                        className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${item.badgeTone}`}
                      >
                        {item.ctaLabel}
                      </span>
                    </div>
                  </div>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm ring-1 ring-slate-200 transition-all group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-white group-hover:ring-primary">
                    <ArrowRight size={17} aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
