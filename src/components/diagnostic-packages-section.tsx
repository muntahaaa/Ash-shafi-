import Image from 'next/image';
import { Phone, MessageSquare, CheckCircle2, Tag } from 'lucide-react';
import { DIAGNOSTIC_PACKAGES } from '@/data/packages';
import { clinic } from '@/data/clinic';

export function DiagnosticPackagesSection() {
  return (
    <section
      id="diagnostic-packages"
      className="mx-auto my-14 w-full max-w-6xl scroll-mt-24 sm:my-20"
      aria-labelledby="diagnostic-packages-title"
    >
      <div className="mb-8 px-1 text-center sm:mb-10 sm:px-4">
        <span className="mb-3 inline-block rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-green-800">
          Affordable Health Screening
        </span>
        <h2
          id="diagnostic-packages-title"
          className="break-words text-2xl font-extrabold leading-tight tracking-tight text-green-950 sm:text-3xl md:text-4xl"
        >
          Diagnostic Packages &amp; Health Checkup Offers
        </h2>
        <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-green-600" />
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-slate-700 sm:text-base">
          Compare package prices and included tests below. All package details are selectable text so you can easily review or ask our desk about same-day availability.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {DIAGNOSTIC_PACKAGES.map((pkg) => {
          const whatsappHref = `${clinic.whatsappUrl}?text=${encodeURIComponent(
            `Hello, I would like to ask about availability for the ${pkg.name} (${pkg.packagePrice}).`
          )}`;

          return (
            <article
              key={pkg.id}
              className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-green-200 bg-white shadow-md shadow-green-950/5 transition-shadow hover:shadow-xl"
            >
              {/* Visual Poster Thumbnail */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-green-100 bg-slate-50">
                <Image
                  src={pkg.src}
                  alt={pkg.alt}
                  fill
                  sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1280px) 50vw, 560px"
                  className="object-contain p-2"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white shadow">
                  <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                  {pkg.discountBadge}
                </span>
              </div>

              {/* Selectable Package Details */}
              <div className="flex flex-1 flex-col justify-between space-y-4 p-5 sm:p-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-900">{pkg.name}</h3>
                      <p className="text-sm font-semibold text-green-800">{pkg.bnName} · {pkg.taglineBn}</p>
                    </div>
                    <div className="rounded-xl border border-green-200 bg-green-50 px-3.5 py-2 text-right">
                      {pkg.regularPrice && (
                        <p className="text-xs font-semibold text-slate-500 line-through">
                          Regular: {pkg.regularPrice}
                        </p>
                      )}
                      <p className="text-lg font-extrabold text-green-800">{pkg.packagePrice}</p>
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                      Included Tests ({pkg.tests.length}):
                    </p>
                    <ul className="grid grid-cols-1 gap-1.5 text-sm text-slate-700 sm:grid-cols-2">
                      {pkg.tests.map((test) => (
                        <li key={test} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-700" aria-hidden="true" />
                          <span>{test}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Clear Availability Actions */}
                <div className="grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-2">
                  <a
                    href={`tel:${clinic.primaryPhone}`}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
                    aria-label={`Call ${clinic.primaryPhoneDisplay} to ask availability for ${pkg.name}`}
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Call for Availability</span>
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-emerald-600 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-900 transition-colors hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                    aria-label={`Ask about ${pkg.name} availability on WhatsApp`}
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
