import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ChevronRight, CheckCircle2, BookOpen } from 'lucide-react';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.promptgridai.com';

export const metadata: Metadata = {
  title: 'Editorial Guidelines',
  description:
    'Discover how PromptGrid AI researches, tests, and maintains technical guides, AI system prompts, and troubleshooting documentation.',
  alternates: {
    canonical: `${SITE_URL}/editorial-guidelines`,
  },
  openGraph: {
    title: 'Editorial Guidelines | PromptGrid AI',
    description:
      'How PromptGrid AI researches, tests, and maintains technical guides and AI resources.',
    url: `${SITE_URL}/editorial-guidelines`,
    siteName: 'PromptGrid AI',
    type: 'website',
  },
};

export default function EditorialGuidelinesPage() {
  return (
    <div className="py-8 bg-[#FAF9FD] dark:bg-[#070A12] min-h-screen text-gray-900 dark:text-gray-100 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 font-medium">
          <Link href="/" className="hover:text-[#6C5CE7] dark:hover:text-[#A78BFA] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
          <span className="text-gray-900 dark:text-white font-semibold">Editorial Guidelines</span>
        </nav>

        {/* Header Banner */}
        <div className="rounded-[28px] bg-[#E8E4FD] dark:bg-[#131726] p-8 sm:p-10 border border-purple-100 dark:border-purple-900/30 transition-colors">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/80 dark:bg-[#0D101A] text-[#6C5CE7] dark:text-[#A78BFA]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Quality Standards</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#111827] dark:text-white mt-4 tracking-tight">
            Editorial Guidelines
          </h1>

          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-3 max-w-2xl leading-relaxed">
            Our editorial process is designed to ensure every prompt template, tool comparison, and error fix published on PromptGrid AI delivers practical, verifiable value to developers.
          </p>
        </div>

        {/* Guidelines Card */}
        <div className="bg-white dark:bg-[#131722] rounded-[28px] p-7 sm:p-10 border border-gray-100 dark:border-gray-800/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-7 transition-colors">
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
              1. Practical Utility Over Hype
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Every article must solve a concrete engineering or workflow problem. We prioritize structured takeaways, copyable system prompt blueprints, and reproducible code fixes over generic commentary.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
              2. Review & Verification Process
            </h2>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#6C5CE7] flex-shrink-0 mt-0.5" />
                <span><strong>API & SDK Accuracy:</strong> Error codes, rate-limit headers, and SDK patterns are checked against current provider documentation.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#6C5CE7] flex-shrink-0 mt-0.5" />
                <span><strong>Balanced Tool Comparisons:</strong> Open-source alternatives are evaluated on latency, hosting requirements, licensing, and ecosystem maturity.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#6C5CE7] flex-shrink-0 mt-0.5" />
                <span><strong>Continuous Updates:</strong> When frameworks or model behaviors change, we update existing guides or archive outdated recommendations.</span>
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
              3. Corrections & Reader Feedback
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              If you notice a technical inaccuracy, broken example, or outdated dependency in any article, please let us know via our{' '}
              <Link href="/contact" className="text-[#6C5CE7] dark:text-[#A78BFA] underline">
                Contact page
              </Link>{' '}
              so our team can verify and update the guide promptly.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
