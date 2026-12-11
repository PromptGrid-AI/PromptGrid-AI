import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ChevronRight, Mail, MessageSquare, Clock } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.promptgridai.com';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with the PromptGrid AI editorial team for technical feedback, article corrections, tool suggestions, or privacy inquiries.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Contact Us | PromptGrid AI',
    description:
      'Get in touch with the PromptGrid AI editorial team for technical feedback, corrections, or inquiries.',
    url: `${SITE_URL}/contact`,
    siteName: 'PromptGrid AI',
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <div className="py-8 bg-[#FAF9FD] dark:bg-[#070A12] min-h-screen text-gray-900 dark:text-gray-100 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 font-medium">
          <Link href="/" className="hover:text-[#6C5CE7] dark:hover:text-[#A78BFA] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
          <span className="text-gray-900 dark:text-white font-semibold">Contact</span>
        </nav>

        {/* Header Banner */}
        <div className="rounded-[28px] bg-[#E8E4FD] dark:bg-[#131726] p-8 sm:p-10 border border-purple-100 dark:border-purple-900/30 transition-colors">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-white/80 dark:bg-[#0D101A] text-[#6C5CE7] dark:text-[#A78BFA]">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-[#111827] dark:text-white mt-4 tracking-tight">
            Contact PromptGrid AI
          </h1>

          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-3 max-w-2xl leading-relaxed">
            Spotted an outdated API flag, want to suggest an open-source AI tool, or have a privacy question? Send us a message below or email our team directly.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Info Cards */}
          <div className="md:col-span-4 space-y-4">
            <div className="bg-white dark:bg-[#131722] rounded-2xl p-5 border border-gray-100 dark:border-gray-800/80 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] dark:bg-[#6C5CE7]/20 flex items-center justify-center text-[#6C5CE7] dark:text-[#A78BFA]">
                <Mail className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white">Direct Email</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Editorial & general inquiries:</p>
              <a
                href="mailto:contact@promptgridai.com"
                className="block text-xs font-semibold text-[#6C5CE7] dark:text-[#A78BFA] hover:underline break-all"
              >
                contact@promptgridai.com
              </a>
              <p className="text-xs text-gray-500 dark:text-gray-400 pt-1">Privacy & GDPR requests:</p>
              <a
                href="mailto:privacy@promptgridai.com"
                className="block text-xs font-semibold text-[#6C5CE7] dark:text-[#A78BFA] hover:underline break-all"
              >
                privacy@promptgridai.com
              </a>
            </div>

            <div className="bg-white dark:bg-[#131722] rounded-2xl p-5 border border-gray-100 dark:border-gray-800/80 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] dark:bg-[#6C5CE7]/20 flex items-center justify-center text-[#6C5CE7] dark:text-[#A78BFA]">
                <Clock className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-bold text-gray-900 dark:text-white">Response Time</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                We review all editorial feedback and technical corrections within 1–2 business days.
              </p>
            </div>
          </div>

          {/* Form Card */}
          <div className="md:col-span-8 bg-white dark:bg-[#131722] rounded-[28px] p-6 sm:p-8 border border-gray-100 dark:border-gray-800/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
            <h2 className="text-lg font-bold text-[#111827] dark:text-white mb-4">
              Send a Message
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
