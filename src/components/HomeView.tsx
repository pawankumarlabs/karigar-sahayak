'use client';

import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Clock,
  Globe2,
  IndianRupee,
  Mic,
  QrCode,
  ShieldCheck,
  Sparkles,
  Store,
} from 'lucide-react';
import type { ActiveTab } from '@/types/karigar';

interface HomeViewProps {
  onNavigate: (tab: ActiveTab) => void;
  marketplaceCount: number;
}

export default function HomeView({ onNavigate, marketplaceCount }: HomeViewProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-[#E7E5E4] bg-white px-6 py-10 shadow-sm sm:px-10 sm:py-14 lg:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFF7ED] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#EFF6FF] blur-3xl"
        />

        <div className="relative max-w-4xl">
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C2410C]/20 bg-[#FFF7ED] px-3.5 py-1.5 text-xs font-semibold text-[#C2410C]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Uttar Pradesh One District One Product (ODOP) × ONDC Initiative</span>
          </div>

          <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-[#1C1917] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            Giving Uttar Pradesh’s Artisans a{' '}
            <span className="text-[#C2410C]">Direct Voice</span> to the Global
            Market.
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#57534E] sm:text-lg">
            Across Varanasi, Lucknow, Moradabad, Bhadohi, and Agra, master weavers
            and craftspeople lose <strong className="font-semibold text-[#1C1917]">40–60% of their margin</strong>{' '}
            to layers of middlemen and English-only digital cataloging—while
            machine-made counterfeits erode centuries-old Geographical Indication
            (GI) heritage. <strong className="font-semibold text-[#1C1917]">Karigar Sahayak</strong> turns a
            20-second voice note in Bhojpuri, Awadhi, Hindi, or Hinglish into a
            verified, fair-priced, ONDC-ready global listing with a scannable QR
            provenance certificate.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('studio')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C2410C] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-150 hover:bg-[#9A3412] focus:outline-none focus:ring-2 focus:ring-[#C2410C] focus:ring-offset-2 sm:text-base"
            >
              <Mic className="h-4 w-4" />
              <span>Start Live Demo</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('marketplace')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E7E5E4] bg-white px-6 py-3.5 text-sm font-semibold text-[#1C1917] transition-all duration-150 hover:border-[#1E3A8A]/40 hover:bg-[#EFF6FF] hover:text-[#1E3A8A] sm:text-base"
            >
              <Store className="h-4 w-4" />
              <span>Explore Verified Marketplace ({marketplaceCount})</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3 Crisp KPI Stat Cards */}
      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-sm transition-shadow hover:shadow-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#C2410C]">
              <IndianRupee className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-bold text-[#047857]">
              Direct-to-Artisan
            </span>
          </div>
          <p className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#1C1917]">
            ₹0
          </p>
          <p className="mt-1 text-sm font-semibold text-[#1C1917]">
            Middleman Commission Markup
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
            AI fair-price benchmarking shows wholesale vs. fair retail and global
            export value upfront.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-sm transition-shadow hover:shadow-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1E3A8A]">
              <Clock className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1E3A8A]">
              Dialect-First AI
            </span>
          </div>
          <p className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#1C1917]">
            ~40 sec
          </p>
          <p className="mt-1 text-sm font-semibold text-[#1C1917]">
            Vernacular Voice-to-ONDC Listing
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
            Speak naturally in Hindi, Bhojpuri, Awadhi, or Hinglish—no typing or
            English forms required.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-sm transition-shadow hover:shadow-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]">
              <QrCode className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-bold text-[#047857]">
              Anti-Counterfeit
            </span>
          </div>
          <p className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#1C1917]">
            100%
          </p>
          <p className="mt-1 text-sm font-semibold text-[#1C1917]">
            QR-Verified Craft Provenance
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
            Every cataloged craft mints a cryptographic provenance hash linked to
            its UP GI district &amp; artisan ID.
          </p>
        </div>
      </section>

      {/* Problem vs Solution Cards */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* The Ground Reality (Problem) */}
        <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>The Artisan Barrier</span>
          </div>
          <h2 className="mt-3 font-serif text-2xl font-bold text-[#1C1917]">
            Why Authentic UP Crafts Stay Undervalued
          </h2>
          <ul className="mt-5 space-y-3.5 text-sm text-[#57534E]">
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#C2410C]" />
              <span>
                <strong className="text-[#1C1917]">English-Only E-Commerce Forms:</strong>{' '}
                Millions of rural karigars cannot write SEO titles, HS codes, or
                material specs in English.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#C2410C]" />
              <span>
                <strong className="text-[#1C1917]">40–60% Middleman Margin Loss:</strong>{' '}
                A Banarasi silk saree woven over 15 days sells locally at ₹4,000
                wholesale while metros retail it above ₹9,000.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#C2410C]" />
              <span>
                <strong className="text-[#1C1917]">Power-Loom Counterfeits:</strong>{' '}
                Buyers cannot verify if a product is genuine GI-tagged handcraft,
                eroding trust and export premiums.
              </span>
            </li>
          </ul>
        </div>

        {/* The Karigar Sahayak Solution */}
        <div className="rounded-2xl border border-[#1E3A8A]/20 bg-gradient-to-br from-white via-white to-[#EFF6FF]/50 p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#047857]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>The Karigar Sahayak Platform</span>
          </div>
          <h2 className="mt-3 font-serif text-2xl font-bold text-[#1C1917]">
            Vernacular Voice In, Verified Global Commerce Out
          </h2>
          <ul className="mt-5 space-y-3.5 text-sm text-[#57534E]">
            <li className="flex items-start gap-3">
              <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
              <span>
                <strong className="text-[#1C1917]">Regional Dialect Understanding:</strong>{' '}
                Extracts craft category, GI district, materials, and artisan days
                from natural Bhojpuri, Awadhi, Hindi, or Hinglish speech.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
              <span>
                <strong className="text-[#1C1917]">Transparent Fair-Price Engine:</strong>{' '}
                Benchmarks local wholesale against fair direct retail and USD
                export rates so artisans negotiate with confidence.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
              <span>
                <strong className="text-[#1C1917]">ONDC + QR Provenance Passport:</strong>{' '}
                One click generates ONDC-compatible Beckn JSON and a printable QR
                certificate verifiable by any buyer worldwide.
              </span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
