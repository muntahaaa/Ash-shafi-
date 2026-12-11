import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, MapPin, MessageSquare, Navigation, Phone } from 'lucide-react';
import { CLINIC_SERVICES, getClinicService } from '@/data/services';
import { BRANCHES, clinic, formatPhoneDisplay, SITE_URL } from '@/data/clinic';
import { JsonLd } from '@/components/json-ld';

type ServicePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CLINIC_SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = getClinicService((await params).slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${SITE_URL}/services/${service.slug}`,
      type: 'website',
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = getClinicService((await params).slug);
  if (!service) notFound();

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: service.title,
    alternateName: service.bnTitle,
    description: service.metaDescription,
    url: `${SITE_URL}/services/${service.slug}`,
    availableAtOrFrom: [{ '@id': clinic.mainBranch.id }, { '@id': clinic.secondBranch.id }],
  };

  const whatsappHref = `${clinic.whatsappUrl}?text=${encodeURIComponent(
    `Hello, I would like information about ${service.title} at Ash-Shafi Medical Center.`
  )}`;

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white text-slate-900">
      <JsonLd data={serviceJsonLd} />

      <header className="border-b border-green-100 bg-white/95">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2.5 font-bold text-green-950">
            <Image src="/Logo[2].png" alt="Ash-Shafi Medical Center logo" width={40} height={40} />
            <span>Ash-Shafi Medical Center</span>
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-sm font-bold text-green-800 hover:bg-green-50"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <div className="rounded-3xl border border-green-200 bg-white p-6 shadow-xl shadow-green-950/5 sm:p-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-1 text-xs font-bold text-green-800">
            <Clock size={14} aria-hidden="true" />
            <span>{clinic.hoursEn}</span>
          </div>

          <h1 className="text-3xl font-extrabold text-green-950 sm:text-4xl">{service.title}</h1>
          <p className="mt-2 text-lg font-bold text-green-800">{service.bnTitle}</p>

          <p className="mt-5 text-base leading-7 text-slate-700">{service.overview}</p>
          <p className="mt-2 text-base leading-7 text-slate-700">{service.bnOverview}</p>

          <div className="my-8 grid gap-6 md:grid-cols-2">
            <section className="flex flex-col justify-between rounded-2xl border border-green-100 bg-green-50/50 p-5">
              <div>
                <h2 className="mb-3 text-lg font-extrabold text-green-950">আমাদের কাছে আপনি পাচ্ছেন</h2>
                <ul className="space-y-2.5 text-sm text-slate-800">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-700" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <Link
                  href="/doctors"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3 text-center text-sm font-bold text-white shadow-sm transition-colors hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
                >
                  <span>ডাক্তারদের তালিকা দেখতে এখানে ক্লিক করুন</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </section>

            <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div>
                <h2 className="mb-2 text-lg font-extrabold text-slate-900">
                  {service.preparationHeading ?? 'Preparation & Availability'}
                </h2>
                <p className="text-sm leading-relaxed text-slate-700">{service.preparationNote}</p>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={`tel:${clinic.primaryPhone}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3 text-sm font-bold text-white hover:bg-green-800"
                >
                  <Phone size={16} aria-hidden="true" />
                  <span>Call Now ({clinic.primaryPhoneDisplay})</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-bold text-white hover:bg-[#15803D]"
                >
                  <MessageSquare size={16} aria-hidden="true" />
                  <span>Ask Availability on WhatsApp</span>
                </a>
                <Link
                  href={service.relatedHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-green-700/30 bg-white px-4 py-2.5 text-sm font-bold text-green-900 hover:bg-green-50"
                >
                  <span>{service.relatedLabel}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </section>
          </div>

          <section className="border-t border-green-100 pt-6">
            <h2 className="mb-4 text-xl font-extrabold text-green-950">Visit Either Branch in Pallabi, Mirpur</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {BRANCHES.map((branch) => (
                <div key={branch.key} className="rounded-2xl border border-green-200 bg-green-50/40 p-4">
                  <p className="font-bold text-green-950">{branch.shortTitle}</p>
                  <p className="mt-1 flex items-start gap-2 text-sm text-slate-700">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-green-700" aria-hidden="true" />
                    <span>{branch.fullAddress}</span>
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {branch.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-green-700 px-3.5 py-2 font-mono text-xs font-bold text-white hover:bg-green-800"
                      >
                        <Phone size={14} aria-hidden="true" />
                        <span>{formatPhoneDisplay(phone)}</span>
                      </a>
                    ))}
                    <a
                      href={branch.map}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-green-700/30 bg-white px-3.5 py-2 text-xs font-bold text-green-900 hover:bg-green-50"
                    >
                      <Navigation size={14} aria-hidden="true" />
                      <span>Directions</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
