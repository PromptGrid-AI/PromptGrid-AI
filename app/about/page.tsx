import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import {
  ChevronRight,
  Sparkles,
  BookOpen,
  Wrench,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.promptgridai.com';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about PromptGrid AI, our editorial mission, and how we test, benchmark, and curate production-ready AI prompts, open-source tools, and API error fixes.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About Us | PromptGrid AI',
    description:
      'Learn about PromptGrid AI, our editorial mission, and how we test, benchmark, and curate production-ready AI resources.',
    url: `${SITE_URL}/about`,
    siteName: 'PromptGrid AI',
    type: 'website',
  },
};

export default function AboutPage() {
  const pillars = [
    {
      icon: <BookOpen className="w-5 h-5 text-[#6C5CE7] dark:text-[#A78BFA]" />,
      title: 'Production System Prompts',
      desc: 'Structured, deterministic prompt templates engineered for coding, document extraction, RAG pipelines, and multi-agent workflows.',
      href: '/prompts',
    },
    {
      icon: <Wrench className="w-5 h-5 text-[#6C5CE7] dark:text-[#A78BFA]" />,
      title: 'Open-Source Alternatives',
      desc: 'Practical comparisons and self-hosted alternatives to expensive proprietary LLM APIs, vector databases, and AI developer platforms.',
      href: '/alternatives',
    },
    {
      icon: <AlertCircle className="w-5 h-5 text-[#6C5CE7] dark:text-[#A78BFA]" />,
      title: 'Runtime Error Diagnostics',
      desc: 'Step-by-step post-mortems and code-level solutions for real-world LLM API errors like rate limits, context overflows, and timeouts.',
      href: '/fixes',
    },
  ];

  return (
    <div className="py-8 bg-[#FAF9FD] dark:bg-[#070A12] min-h-screen text-gray-900 dark:text-gray-100 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 font-medium">
          <Link href="/" className="hover:text-[#6C5CE7] dark:hover:text-[#A78BFA] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
          <span className="text-gray-900 dark:text-white font-semibold">About Us</span>
        </nav>

        {/* Header Banner */}
        <div className="rounded-[28px] bg-[#E8E4FD] dark:bg-[#131726] p-8 sm:p-10 border border-purple-100 dark:border-purple-900/30 transition-colors">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/80 dark:bg-[#0D101A] text-[#6C5CE7] dark:text-[#A78BFA]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About PromptGrid AI</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#111827] dark:text-white mt-4 tracking-tight">
            Engineering Clarity for AI Builders
          </h1>

          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-3 max-w-2xl leading-relaxed">
            PromptGrid AI is an independent technical publication dedicated to helping developers, prompt engineers, and AI practitioners build reliable, cost-effective LLM applications without guesswork.
          </p>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pillars.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="group bg-white dark:bg-[#131722] rounded-2xl p-6 border border-gray-100 dark:border-gray-800/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-[#6C5CE7]/50 transition-all space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] dark:bg-[#6C5CE7]/20 flex items-center justify-center">
                {item.icon}
              </div>
              <h2 className="text-sm font-bold text-[#111827] dark:text-white group-hover:text-[#6C5CE7] dark:group-hover:text-[#A78BFA] transition-colors">
                {item.title}
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </Link>
          ))}
        </div>

        {/* Main Story & Standards */}
        <div className="bg-white dark:bg-[#131722] rounded-[28px] p-7 sm:p-10 border border-gray-100 dark:border-gray-800/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-6 transition-colors">
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
              Why We Built PromptGrid AI
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              The AI ecosystem moves fast, and most online tutorials are filled with superficial prompt lists or outdated code snippets that fail in production. We started PromptGrid AI to bridge the gap between experimentation and real-world deployment.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Every guide we publish focuses on concrete implementation details: reproducible system prompts, clear architectural trade-offs, cost comparisons for open-source alternatives, and actionable fixes for production API failures.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-800">
            <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
              Our Editorial Commitments
            </h2>
            <ul className="space-y-2.5 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#6C5CE7] flex-shrink-0 mt-0.5" />
                <span><strong>Technical Accuracy:</strong> Code examples, error codes, and prompt parameters are reviewed against current LLM API specifications.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#6C5CE7] flex-shrink-0 mt-0.5" />
                <span><strong>Independent Evaluation:</strong> Tool comparisons highlight real limitations, licensing, and infrastructure trade-offs objectively.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#6C5CE7] flex-shrink-0 mt-0.5" />
                <span><strong>Reader-First Experience:</strong> Free access to copyable templates, structured takeaways, and zero paywalls.</span>
              </li>
            </ul>
          </section>

          <section className="pt-4 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] dark:bg-[#6C5CE7]/20 flex items-center justify-center text-[#6C5CE7] dark:text-[#A78BFA]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111827] dark:text-white">Have a question or correction?</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Reach out to our editorial team anytime.</p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#6C5CE7] hover:bg-[#5B4BC4] text-white text-xs font-semibold transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
