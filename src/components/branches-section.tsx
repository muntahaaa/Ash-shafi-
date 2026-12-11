import React from 'react';
import Image from 'next/image';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BRANCHES, formatPhoneDisplay } from '@/data/clinic';

export function BranchesSection() {
  return (
    <section
      id="branches"
      className="scroll-mt-24 bg-gradient-to-b from-primary/[0.04] via-background to-primary/[0.04] py-16 md:py-24"
      aria-labelledby="branches-heading"
    >
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            Locations &amp; Opening Hours
          </span>
          <h2 id="branches-heading" className="font-headline text-3xl font-extrabold tracking-tight text-green-950 sm:text-4xl md:text-5xl">
            Choose Your Branch
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-700 sm:text-lg">
            Select either Pallabi / Mirpur branch below to call directly or open Google Maps directions.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {BRANCHES.map((branch) => (
            <Card
              key={branch.key}
              className="flex flex-col overflow-hidden rounded-3xl border border-green-200 bg-white shadow-lg shadow-green-950/5 transition-shadow hover:shadow-xl"
            >
              <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                <Image
                  src={branch.image}
                  alt={branch.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow">
                  {branch.label}
                </span>
              </div>

              <CardHeader className="pb-2 pt-6">
                <CardTitle className="font-headline text-2xl font-extrabold text-slate-900">
                  {branch.shortTitle}
                </CardTitle>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between space-y-5">
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <span className="font-medium leading-relaxed">{branch.fullAddress}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <span className="font-semibold text-slate-800">{branch.hoursEn}</span>
                  </div>
                </div>

                {/* Call & Directions Actions */}
                <div className="space-y-3 border-t border-slate-100 pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Call {branch.label}
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {branch.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-mono text-sm font-bold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                        aria-label={`Call ${branch.label} at ${formatPhoneDisplay(phone)}`}
                      >
                        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{formatPhoneDisplay(phone)}</span>
                      </a>
                    ))}
                  </div>

                  <a
                    href={branch.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-300 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <Navigation className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Directions (Google Maps)</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
