"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Calendar, Clock } from 'lucide-react';
import { BRANCHES, clinic, formatPhoneDisplay } from '@/data/clinic';

export function ContactForm() {
  return (
    <Card className="overflow-hidden rounded-3xl border border-primary/20 bg-white shadow-xl shadow-primary/5">
      <div className="h-2 w-full bg-gradient-to-r from-primary/50 via-primary to-primary/50" />

      <CardHeader className="pb-2 pt-6 text-center">
        <div className="mx-auto mb-3 w-fit rounded-full bg-primary/10 p-3.5 text-primary">
          <Calendar className="h-6 w-6" aria-hidden="true" />
        </div>
        <CardTitle className="font-headline text-2xl font-bold text-slate-900">
          Direct Phone Booking
        </CardTitle>
        <p className="px-2 pt-2 text-sm font-medium leading-relaxed text-slate-700">
          অ্যাপয়েন্টমেন্ট বা সিরিয়ালের জন্য নিচের নম্বরে ট্যাপ করে সরাসরি কল করুন।
        </p>
      </CardHeader>

      <CardContent className="space-y-5 p-6 pt-4">
        {BRANCHES.map((branch) => (
          <div key={branch.key} className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                {branch.label} Serial
              </span>
              <span className="ml-3 h-0.5 flex-grow bg-primary/10" />
            </div>

            <div className="grid gap-2.5">
              {branch.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  className="group flex min-h-[50px] items-center justify-between rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 font-mono text-sm font-bold text-slate-900 transition-colors hover:border-primary hover:bg-primary hover:text-white md:text-base"
                >
                  <span className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-primary group-hover:text-white" aria-hidden="true" />
                    <span>{formatPhoneDisplay(phone)}</span>
                  </span>
                  <span className="rounded-full bg-primary/15 px-2.5 py-1 text-xs font-bold tracking-wide text-primary group-hover:bg-white/20 group-hover:text-white">
                    CALL NOW
                  </span>
                </a>
              ))}
            </div>
          </div>
        ))}

        <div className="flex gap-3 rounded-2xl border border-primary/15 bg-primary/5 p-4 text-sm leading-relaxed text-slate-800">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <span className="mb-0.5 block font-bold text-slate-900">Clinic Hours (সেবার সময়):</span>
            <span>{clinic.hoursBn} · {clinic.hoursEn}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
