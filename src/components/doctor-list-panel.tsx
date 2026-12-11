"use client";

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { CalendarDays, Clock, GraduationCap, Phone, Search, Stethoscope, ChevronRight, X } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { doctors } from '@/data/doctors';
import { clinic } from '@/data/clinic';
import { getDoctorProfileByName, parseDoctorDetails, parseDoctorSchedule } from '@/data/doctor-profiles';
import type { Doctor } from '@/types/doctor';

interface DoctorCardProps {
  doctor: Doctor;
  specialty: string;
}

function DoctorCard({ doctor, specialty }: DoctorCardProps) {
  const profile = getDoctorProfileByName(doctor.name);
  const slug = profile?.slug;
  const details = parseDoctorDetails(doctor.description);
  const schedule = parseDoctorSchedule(doctor.time);

  return (
    <Card className="border-l-4 border-l-green-700 border-green-200/80 bg-white shadow-sm transition-colors hover:border-green-400">
      <CardContent className="space-y-3.5 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="mb-1.5 inline-block rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-800">
              {profile?.englishSpecialty ?? specialty}
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
              {slug ? (
                <Link href={`/doctors/${slug}`} className="hover:text-green-700 hover:underline">
                  {doctor.name}
                </Link>
              ) : (
                doctor.name
              )}
            </h3>
            {profile?.englishName && (
              <p className="text-sm font-semibold text-slate-700">{profile.englishName}</p>
            )}
          </div>
          {doctor.registrationNumber && (
            <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">
              BM&amp;DC Reg: {doctor.registrationNumber}
            </span>
          )}
        </div>

        {/* Structured practical info */}
        <dl className="grid grid-cols-1 gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-sm sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600">
              <GraduationCap className="h-4 w-4 text-green-700" aria-hidden="true" />
              <span>Qualification &amp; Affiliation</span>
            </dt>
            <dd className="mt-1 font-semibold text-slate-900">{details.qualification}</dd>
            <dd className="mt-0.5 text-xs leading-relaxed text-slate-700">{details.affiliation}</dd>
          </div>

          <div>
            <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600">
              <CalendarDays className="h-4 w-4 text-green-700" aria-hidden="true" />
              <span>Visiting Days</span>
            </dt>
            <dd className="mt-1 font-medium text-slate-800">{schedule.visitingDays}</dd>
          </div>

          <div>
            <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600">
              <Clock className="h-4 w-4 text-green-700" aria-hidden="true" />
              <span>Chamber Hours</span>
            </dt>
            <dd className="mt-1 font-medium text-slate-800">{schedule.chamberHours}</dd>
          </div>
        </dl>

        {/* Action buttons */}
        <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap">
          <a
            href={`tel:${clinic.primaryPhone}`}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
            aria-label={`Call ${clinic.primaryPhoneDisplay} for ${profile?.englishName ?? doctor.name} appointment`}
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Serial: {clinic.primaryPhoneDisplay}</span>
          </a>

          {slug && (
            <Link
              href={`/doctors/${slug}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-green-700/30 bg-green-50 px-4 py-2.5 text-sm font-bold text-green-900 transition-colors hover:bg-green-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
            >
              <span>Full Profile</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

/** Shared doctor directory used on both the homepage and /doctors. */
export function DoctorListPanel() {
  const [query, setQuery] = useState('');

  const specialtyKeys = useMemo(() => Object.keys(doctors), []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const matches: Array<{ specialty: string; doctor: Doctor }> = [];
    for (const specialty of specialtyKeys) {
      for (const doctor of doctors[specialty]) {
        const profile = getDoctorProfileByName(doctor.name);
        const haystack = [
          doctor.name,
          doctor.description,
          doctor.time ?? '',
          specialty,
          profile?.englishName ?? '',
          profile?.englishSpecialty ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (haystack.includes(q)) {
          matches.push({ specialty, doctor });
        }
      }
    }
    return matches;
  }, [query, specialtyKeys]);

  return (
    <div className="space-y-4">
      {/* Search box for finding a doctor or specialty quickly */}
      <div className="relative">
        <label htmlFor="doctor-directory-search" className="sr-only">
          Search doctors by name, specialty or qualification
        </label>
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
        <input
          id="doctor-directory-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search doctor, specialty (e.g. Medicine, Gynecology, Child)..."
          className="min-h-[46px] w-full rounded-xl border border-green-300 bg-white py-2.5 pl-10 pr-10 text-sm text-slate-900 shadow-sm placeholder:text-slate-500 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/20"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            aria-label="Clear doctor search"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {query.trim() ? (
        <div className="space-y-4">
          <p className="text-sm font-semibold text-slate-700">
            Found {searchResults.length} matching {searchResults.length === 1 ? 'doctor' : 'doctors'}
          </p>
          {searchResults.length > 0 ? (
            <div className="grid gap-4">
              {searchResults.map(({ specialty, doctor }, i) => (
                <DoctorCard key={`${specialty}-${doctor.name}-${i}`} doctor={doctor} specialty={specialty} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
              No matching doctor found. Please call{' '}
              <a href={`tel:${clinic.primaryPhone}`} className="font-bold text-green-700 underline">
                {clinic.primaryPhoneDisplay}
              </a>{' '}
              for assistance.
            </div>
          )}
        </div>
      ) : (
        <Accordion type="single" collapsible defaultValue="doctor-specialty-0" className="w-full space-y-3">
          {specialtyKeys.map((specialty, index) => (
            <AccordionItem
              key={specialty}
              value={`doctor-specialty-${index}`}
              className="overflow-hidden rounded-2xl border border-green-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md"
            >
              <AccordionTrigger className="px-5 py-4 text-left text-base font-bold text-slate-900 hover:bg-green-50/70 sm:px-6 sm:text-lg">
                <span className="flex items-center gap-2.5 pr-2">
                  <Stethoscope className="h-4 w-4 shrink-0 text-green-700" aria-hidden="true" />
                  <span>{specialty}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-5 pt-2 sm:px-6">
                <div className="grid gap-4">
                  {doctors[specialty].map((doctor, doctorIndex) => (
                    <DoctorCard key={`${doctor.name}-${doctorIndex}`} doctor={doctor} specialty={specialty} />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}
