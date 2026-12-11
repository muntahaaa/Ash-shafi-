import { Mail, Phone, MapPin, MessageSquare, Globe, Navigation } from 'lucide-react';
import { ContactForm } from './contact-form';
import { BRANCHES, clinic, formatPhoneDisplay } from '@/data/clinic';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-gradient-to-b from-background via-primary/[0.03] to-background py-16 md:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            Get in Touch
          </span>
          <h2 id="contact-heading" className="font-headline text-3xl font-extrabold tracking-tight text-green-950 sm:text-4xl md:text-5xl">
            Contact Us
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-700 sm:text-lg">
            Tap to call, message on WhatsApp, or open Google Maps directions directly from your phone.
          </p>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Column: Distinct Phone, WhatsApp, Maps & Social Actions */}
          <div className="space-y-5 lg:col-span-7">
            <h3 className="font-headline text-2xl font-bold text-slate-900">
              Branches, WhatsApp &amp; Direct Channels
            </h3>

            {/* Branch Quick Action Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {BRANCHES.map((branch) => (
                <div
                  key={branch.key}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                      <h4 className="font-bold text-slate-900">{branch.shortTitle}</h4>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700">{branch.fullAddress}</p>
                  </div>

                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={`tel:${branch.phones[0]}`}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary/90"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Call: {formatPhoneDisplay(branch.phones[0])}</span>
                    </a>
                    <a
                      href={branch.map}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border-2 border-sky-700/25 bg-sky-50 px-4 py-2.5 text-sm font-bold text-sky-900 transition-colors hover:bg-sky-100"
                    >
                      <Navigation className="h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                      <span>Open Google Maps</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Distinct WhatsApp, Facebook & Email Buttons */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm">
                <div>
                  <h4 className="text-base font-bold text-slate-900">WhatsApp Serial &amp; Inquiry</h4>
                  <p className="mt-1 text-sm text-slate-700">Direct chat for test availability and booking</p>
                </div>
                <a
                  href={clinic.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#15803D]"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {formatPhoneDisplay(clinic.whatsappNumber)}</span>
                </a>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">
                <div>
                  <h4 className="text-base font-bold text-slate-900">Facebook Page</h4>
                  <p className="mt-1 text-sm text-slate-700">Clinic updates &amp; health package offers</p>
                </div>
                <a
                  href={clinic.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-700"
                >
                  <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Visit Facebook Page</span>
                </a>
              </div>

              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Email Support</h4>
                    <p className="break-all text-sm font-medium text-slate-700">{clinic.email}</p>
                  </div>
                </div>
                <a
                  href={`mailto:${clinic.email}`}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-900 hover:border-primary hover:text-primary"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Phone Booking Card */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
