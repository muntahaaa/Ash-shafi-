"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Menu, Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Logo } from '@/components/logo';
import { BRANCHES, clinic, formatPhoneDisplay } from '@/data/clinic';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Doctors' },
  { href: '#find-service', label: 'Services' },
  { href: '#diagnostic-packages', label: 'Packages' },
  { href: '#branches', label: 'Branches' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-primary/15 bg-background/95 py-1 shadow-lg backdrop-blur-md'
          : 'border-b border-primary/10 bg-background/90 py-1.5 backdrop-blur-sm'
      }`}
    >
      {/* Top Bar Info (Desktop) */}
      <div
        className={`hidden border-b border-primary/10 bg-gradient-to-r from-primary/[0.06] via-primary/[0.02] to-primary/[0.06] transition-all duration-300 lg:block ${
          isScrolled ? 'h-0 overflow-hidden border-none opacity-0' : 'py-2'
        }`}
      >
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span className="inline-flex items-center gap-1.5 font-semibold text-foreground/80">
              <Clock size={14} className="text-primary" aria-hidden="true" />
              <span>{clinic.hoursEn}</span>
            </span>

            {BRANCHES.map((branch) => (
              <div
                key={branch.key}
                className="flex items-center gap-1.5 rounded-full border border-primary/15 bg-white/80 px-3 py-1"
              >
                <Phone size={12} className="text-primary" aria-hidden="true" />
                <span className="font-bold uppercase tracking-wide text-primary">{branch.label}:</span>
                {branch.phones.map((phone, idx) => (
                  <React.Fragment key={phone}>
                    {idx > 0 && <span className="text-foreground/30">|</span>}
                    <a
                      href={`tel:${phone}`}
                      className="font-mono font-semibold text-foreground hover:text-primary hover:underline"
                    >
                      {formatPhoneDisplay(phone)}
                    </a>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${clinic.email}`}
              className="flex items-center gap-1.5 font-medium text-foreground/80 hover:text-primary"
            >
              <Mail size={13} className="text-primary" aria-hidden="true" />
              <span>{clinic.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <nav aria-label="Primary navigation" className="container mx-auto px-3 sm:px-4">
        <div className="flex h-16 items-center justify-between gap-2 sm:h-[72px]">
          <a href="#home" className="flex min-w-0 items-center transition-transform hover:scale-[1.01]">
            <Logo className="text-foreground [&>svg]:text-primary" />
          </a>

          {/* Desktop Navigation & Call Now CTA */}
          <div className="hidden items-center gap-3 md:flex lg:gap-5">
            <div className="flex items-center gap-0.5 rounded-full border border-primary/10 bg-muted/50 p-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-background hover:text-primary hover:shadow-sm lg:px-3.5"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <a
              href={`tel:${clinic.primaryPhone}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Phone size={16} aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Actions (Call Now & Hamburger) */}
          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <a
              href={`tel:${clinic.primaryPhone}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground shadow-md active:scale-95"
              aria-label={`Call Ash-Shafi Medical Center Main Branch at ${clinic.primaryPhoneDisplay}`}
            >
              <Phone size={16} aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-11 w-11 rounded-full border border-primary/25 hover:bg-primary/5"
                  aria-label="Open navigation menu"
                >
                  <Menu className="h-5 w-5 text-primary" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="flex h-full w-[310px] flex-col border-r border-primary/10 bg-background p-0 shadow-2xl sm:w-[360px]"
              >
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex h-full flex-col justify-between overflow-y-auto p-6">
                  <div className="space-y-5">
                    <div className="border-b border-primary/10 pb-4">
                      <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>
                        <Logo className="text-foreground" />
                      </a>
                      <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-foreground/70">
                        <Clock size={13} className="text-primary" aria-hidden="true" />
                        <span>{clinic.hoursEn}</span>
                      </p>
                    </div>

                    <nav aria-label="Mobile menu" className="flex flex-col gap-1.5">
                      {navLinks.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex min-h-[46px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-semibold text-foreground/85 transition-colors hover:bg-primary/10 hover:text-primary"
                        >
                          <span>{link.label}</span>
                          <span className="font-bold text-primary" aria-hidden="true">→</span>
                        </a>
                      ))}
                    </nav>
                  </div>

                  {/* Drawer Footer / Branch Phones & Maps */}
                  <div className="space-y-4 border-t border-primary/10 pt-5">
                    {BRANCHES.map((branch) => (
                      <div key={branch.key} className="space-y-2 rounded-xl border border-primary/10 bg-primary/[0.03] p-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-primary">{branch.shortTitle}</p>
                        <p className="text-xs text-foreground/75">{branch.shortAddress}</p>
                        <div className="flex flex-col gap-2">
                          {branch.phones.map((phone) => (
                            <a
                              key={phone}
                              href={`tel:${phone}`}
                              className="flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-3 py-2 font-mono text-sm font-bold text-primary-foreground"
                            >
                              <Phone size={15} aria-hidden="true" />
                              <span>{formatPhoneDisplay(phone)}</span>
                            </a>
                          ))}
                          <a
                            href={branch.map}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-h-[44px] items-center gap-2 rounded-lg border border-primary/25 bg-background px-3 py-2 text-xs font-bold text-primary"
                          >
                            <MapPin size={15} aria-hidden="true" />
                            <span>Get Directions (Google Maps)</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
