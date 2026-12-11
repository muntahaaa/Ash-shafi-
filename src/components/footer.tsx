import React from 'react';
import Link from 'next/link';
import { Phone, MapPin, Clock } from 'lucide-react';
import { BRANCHES, clinic, formatPhoneDisplay } from '@/data/clinic';

const quickLinks = [
  { href: '/#services', label: 'Doctors' },
  { href: '/#find-service', label: 'Services' },
  { href: '/#diagnostic-packages', label: 'Packages' },
  { href: '/#branches', label: 'Branches' },
  { href: '/#contact', label: 'Contact' },
  { href: '/doctors', label: 'All Doctors' },
  { href: '/tests', label: 'Lab Test Rates' },
];

export function Footer() {
  return (
    <footer className="border-t border-green-900/15 bg-green-950 text-green-50">
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <h2 className="font-headline text-xl font-bold text-white">{clinic.name}</h2>
            <p className="text-sm font-semibold text-green-200">{clinic.taglineBn}</p>
            <p className="flex items-center gap-2 text-sm text-green-100">
              <Clock className="h-4 w-4 shrink-0 text-green-300" aria-hidden="true" />
              <span>{clinic.hoursEn}</span>
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-green-200">Quick Shortcuts</h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1 text-green-100 hover:text-white hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-green-200">Branches &amp; Hotlines</h3>
            {BRANCHES.map((branch) => (
              <div key={branch.key} className="space-y-1 text-sm">
                <p className="font-bold text-white">{branch.shortTitle}</p>
                <a
                  href={branch.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1.5 text-green-200 hover:text-white hover:underline"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{branch.shortAddress}</span>
                </a>
                <div className="flex flex-wrap gap-2 pt-1">
                  {branch.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-green-900/60 px-3 py-2 font-mono text-xs font-semibold text-green-100 hover:bg-green-800 hover:text-white"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{formatPhoneDisplay(phone)}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-green-800/70 pt-6 text-center text-xs text-green-200">
          <p>&copy; {new Date().getFullYear()} {clinic.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
