"use client";

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Home } from 'lucide-react';
import { PATHOLOGICAL_TESTS } from '@/data/tests';
import { DiagnosticPackagesSection } from '@/components/diagnostic-packages-section';
import { clinic, formatPhoneDisplay } from '@/data/clinic';


export function TestsPageClient() {
  const [search, setSearch] = useState('');

  const filteredTests = useMemo(() => {
    return PATHOLOGICAL_TESTS.filter((test) => test.name.toLowerCase().includes(search.toLowerCase()));
  }, [search]);

  return (

    
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-50 bg-green-800 px-4 py-3 text-white shadow-lg">
        <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row">
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-90">
            <Image src="/Logo[2].png" alt="Ash-Shafi Medical Center logo" width={40} height={40} className="h-9 w-9 object-contain" />
            <span className="text-base font-bold">আশ্-শাফি মেডিকেল সেন্টার</span>
          </Link>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href={`tel:${clinic.primaryPhone}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 font-mono text-xs font-bold hover:bg-white/25 sm:text-sm"
            >
              <Phone size={14} aria-hidden="true" />
              <span>Call: {formatPhoneDisplay(clinic.primaryPhone)}</span>
            </a>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-green-900 shadow-sm hover:bg-green-50"
            >
              <Home size={14} aria-hidden="true" />
              <span>হোম পেজ</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10 sm:py-12">
        <div className="mb-10 text-center">
          <h1 id="page-title" className="mb-3 text-3xl font-extrabold text-green-950 sm:text-4xl">
            ল্যাব টেস্ট ও ফি তালিকা (Lab Test Rate Chart)
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
            আশ্-শাফি মেডিকেল সেন্টারে আধুনিক কোয়ালিটি কন্ট্রোলড যন্ত্রপাতির মাধ্যমে প্যাথলজিক্যাল টেস্ট সম্পন্ন করা হয়। নিচে আমাদের নিয়মিত টেস্ট ও ফিসমূহ দেয়া হলো।
          </p>
        </div>

         <DiagnosticPackagesSection />

        <section
          id="pathological-tests"
          aria-labelledby="pathological-tests-title"
          className="mx-auto mb-14 max-w-4xl scroll-mt-24"
        >
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
            <div className="bg-gradient-to-r from-green-800 to-green-700 p-6 text-center text-white">
              <h2 id="pathological-tests-title" className="text-2xl font-bold">প্যাথলজিক্যাল টেস্ট তালিকা</h2>
              <p className="mt-1 text-sm text-green-100">আশ্-শাফি মেডিকেল সেন্টার · প্রতিদিন সকাল ৮টা – রাত ১০টা</p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="relative mb-6">
                <label htmlFor="test-search-input" className="sr-only">
                  Search pathological tests by name
                </label>
                <input
                  id="test-search-input"
                  type="search"
                  placeholder="টেস্টের নাম দিয়ে খুঁজুন (যেমন: CBC, FBS, Dengue)..."
                  className="min-h-[48px] w-full rounded-xl border border-gray-300 py-3 pl-10 pr-4 text-sm text-slate-900 shadow-sm outline-none transition-all focus:border-green-600 focus:ring-2 focus:ring-green-500/30"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <svg className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="px-4 py-4 text-sm font-bold text-gray-800 sm:px-6">টেস্টের নাম (Test Name)</th>
                      <th className="px-4 py-4 text-right text-sm font-bold text-gray-800 sm:px-6">ফি (Tk)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredTests.map((test, i) => (
                      <tr key={i} className="transition-colors hover:bg-green-50/60">
                        <td className="px-4 py-3.5 text-sm font-medium text-gray-800 sm:px-6">{test.name}</td>
                        <td className="px-4 py-3.5 text-right text-sm font-bold text-green-700 sm:px-6">৳{test.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredTests.length === 0 && (
                  <div className="bg-gray-50 py-12 text-center text-gray-600">
                    <p className="mb-2 italic">দুঃখিত, আপনার খোঁজা টেস্টটি পাওয়া যায়নি।</p>
                    <p className="text-xs">
                      সরাসরি তথ্যের জন্য কল করুন:{' '}
                      <a href={`tel:${clinic.primaryPhone}`} className="font-bold text-green-700 underline">
                        {formatPhoneDisplay(clinic.primaryPhone)}
                      </a>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        
      </main>
    </div>
  );
}
