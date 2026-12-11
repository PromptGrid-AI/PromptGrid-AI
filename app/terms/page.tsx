import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ChevronRight, FileText, RefreshCw } from 'lucide-react';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.promptgridai.com';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Read the Terms of Service governing your use of PromptGrid AI guides, system prompt templates, and technical resources.',
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    title: 'Terms of Service | PromptGrid AI',
    description:
      'Read the Terms of Service governing your use of PromptGrid AI guides and resources.',
    url: `${SITE_URL}/terms`,
    siteName: 'PromptGrid AI',
    type: 'website',
  },
};

export default function TermsPage() {
  const lastUpdated = 'December 11, 2026';

  return (
    <div className="py-8 bg-[#FAF9FD] dark:bg-[#070A12] min-h-screen text-gray-900 dark:text-gray-100 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 font-medium">
          <Link href="/" className="hover:text-[#6C5CE7] dark:hover:text-[#A78BFA] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
          <span>Legal</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
          <span className="text-gray-900 dark:text-white font-semibold">Terms of Service</span>
        </nav>

        {/* Header Banner */}
        <div className="rounded-[28px] bg-[#E8E4FD] dark:bg-[#131726] p-8 sm:p-10 border border-purple-100 dark:border-purple-900/30 transition-colors">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/80 dark:bg-[#0D101A] text-[#6C5CE7] dark:text-[#A78BFA]">
            <FileText className="w-3.5 h-3.5" />
            <span>Legal & Compliance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#111827] dark:text-white mt-4 tracking-tight">
            Terms of Service
          </h1>

          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-3 max-w-2xl leading-relaxed">
            By accessing or using PromptGrid AI, you agree to these Terms of Service. Please read them carefully before using our guides, code snippets, or prompt templates.
          </p>

          <div className="flex items-center gap-2 mt-5 text-xs text-gray-500 dark:text-gray-400 font-medium">
            <RefreshCw className="w-3.5 h-3.5 text-[#6C5CE7] dark:text-[#A78BFA]" />
            <span>Last Updated: {lastUpdated}</span>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-[#131722] rounded-[28px] p-7 sm:p-10 border border-gray-100 dark:border-gray-800/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-8 transition-colors">
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
              1. Acceptance of Terms
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              PromptGrid AI (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) provides educational articles, AI system prompt templates, open-source tool comparisons, and troubleshooting guides for informational purposes. Accessing our website constitutes your agreement to these Terms and our{' '}
              <Link href="/privacy" className="text-[#6C5CE7] dark:text-[#A78BFA] underline">
                Privacy Policy
              </Link>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
              2. Use of Prompt Templates & Code Snippets
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              You are free to copy, adapt, and use the system prompt templates and educational code snippets published on PromptGrid AI in your personal or commercial software projects. However, you may not scrape, republish, or redistribute our full articles in bulk without prior written permission.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
              3. Technical Disclaimer & No Warranty
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              AI models, third-party APIs, and open-source frameworks evolve rapidly. While we strive to keep every guide accurate and verified, all content is provided &quot;as is&quot; without warranties of any kind. You are responsible for testing code, prompts, and security configurations in your own staging environment before deploying to production.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
              4. Third-Party Links & Advertising
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Our articles may link to external documentation, GitHub repositories, or third-party tools, and may display advertisements served by partners such as Google AdSense. We are not responsible for the content, pricing, or privacy practices of external websites.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
              5. Contact
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Questions regarding these Terms can be sent via our{' '}
              <Link href="/contact" className="text-[#6C5CE7] dark:text-[#A78BFA] underline">
                Contact page
              </Link>{' '}
              or by email at{' '}
              <a href="mailto:contact@promptgridai.com" className="text-[#6C5CE7] dark:text-[#A78BFA] underline">
                contact@promptgridai.com
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
