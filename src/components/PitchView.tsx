'use client';

import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  FileJson2,
  GraduationCap,
  IndianRupee,
  Mic,
  QrCode,
  Users,
  XCircle,
} from 'lucide-react';

const ARCHITECTURE_STEPS = [
  {
    step: '01',
    title: 'Voice Input (Dialects)',
    subtitle: 'Hindi, Bhojpuri, Awadhi, Hinglish & English audio capture',
    icon: <Mic className="h-5 w-5" />,
    accent: 'bg-[#FFF7ED] text-[#C2410C] border-[#C2410C]/20',
  },
  {
    step: '02',
    title: 'Indic ASR & LLM',
    subtitle: 'Dialect transcription + craft, GI district & material extraction',
    icon: <Cpu className="h-5 w-5" />,
    accent: 'bg-[#EFF6FF] text-[#1E3A8A] border-[#1E3A8A]/20',
  },
  {
    step: '03',
    title: 'Fair-Price Engine',
    subtitle: 'Wholesale vs. direct fair retail & USD export benchmarking',
    icon: <IndianRupee className="h-5 w-5" />,
    accent: 'bg-[#ECFDF5] text-[#047857] border-[#047857]/20',
  },
  {
    step: '04',
    title: 'Provenance Hash (QR)',
    subtitle: 'Deterministic SHA-style hash + scannable SVG QR certificate',
    icon: <QrCode className="h-5 w-5" />,
    accent: 'bg-[#EFF6FF] text-[#1E3A8A] border-[#1E3A8A]/20',
  },
  {
    step: '05',
    title: 'ONDC-Ready JSON',
    subtitle: 'Beckn v1.2 retail catalog payload for pan-India & global apps',
    icon: <FileJson2 className="h-5 w-5" />,
    accent: 'bg-[#FFF7ED] text-[#C2410C] border-[#C2410C]/20',
  },
];

const COMPARISON_ROWS = [
  {
    dimension: 'Cataloging Effort',
    traditional: 'Manual photo shoot, agency form-filling, 2–5 days delay',
    karigar: '~40-second voice note auto-generates bilingual SEO catalog',
  },
  {
    dimension: 'Language Barrier',
    traditional: 'English-only seller dashboards exclude rural karigars',
    karigar: 'Dialect-first input in Hindi, Bhojpuri, Awadhi, and Hinglish',
  },
  {
    dimension: 'Artisan Margin',
    traditional: '40–60% lost across local aggregators & retail middlemen',
    karigar: '₹0 middleman markup; +110% to +138% higher artisan earnings',
  },
  {
    dimension: 'Buyer Trust / Anti-Counterfeit',
    traditional: 'No proof against power-loom fakes; unverified GI claims',
    karigar: '100% QR-verified provenance hash tied to UP ODOP & GI registry',
  },
  {
    dimension: 'Global Reach',
    traditional: 'Confined to local mandis & seasonal exhibitions',
    karigar: 'Instant ONDC-ready JSON & USD export pricing benchmarks',
  },
];

export default function PitchView() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-3 py-1 text-xs font-bold text-[#C2410C]">
          <Award className="h-3.5 w-3.5" />
          Hackathon Pitch &amp; System Architecture
        </span>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
          Built for Scale Across All 75 UP ODOP Districts
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#57534E]">
          Karigar Sahayak bridges vernacular voice AI, transparent fair-market
          pricing, and tamper-evident QR provenance into an open ONDC-ready
          architecture with zero friction for first-time smartphone users.
        </p>
      </div>

      {/* 5-Step System Architecture Flow Strip */}
      <section className="rounded-3xl border border-[#E7E5E4] bg-white p-6 shadow-sm sm:p-8">
        <h2 className="font-serif text-xl font-bold text-[#1C1917]">
          5-Stage End-to-End Pipeline
        </h2>
        <p className="mt-1 text-xs text-[#57534E]">
          From raw dialect speech at the loom to verified global commerce in under
          a minute.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-5">
          {ARCHITECTURE_STEPS.map((item, idx) => (
            <div key={item.step} className="relative flex flex-col">
              <div className="flex flex-1 flex-col rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] p-4 transition-shadow hover:shadow-sm">
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${item.accent}`}
                  >
                    {item.icon}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#57534E]/70">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-[#1C1917]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  {item.subtitle}
                </p>
              </div>

              {idx < ARCHITECTURE_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center md:absolute md:-right-3 md:top-1/2 md:z-10 md:flex md:-translate-y-1/2"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#E7E5E4] bg-white text-[#C2410C] shadow-sm">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Impact Comparison Table */}
      <section className="overflow-hidden rounded-3xl border border-[#E7E5E4] bg-white shadow-sm">
        <div className="border-b border-[#E7E5E4] px-6 py-5 sm:px-8">
          <h2 className="font-serif text-xl font-bold text-[#1C1917]">
            Traditional Middleman Model vs. Karigar Sahayak
          </h2>
          <p className="mt-1 text-xs text-[#57534E]">
            Measurable socioeconomic uplift across cataloging, pricing, trust, and
            export readiness.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E7E5E4] bg-[#FAF9F6] text-xs font-bold uppercase tracking-wider text-[#57534E]">
                <th className="px-6 py-3.5">Dimension</th>
                <th className="px-6 py-3.5">Traditional Middleman Model</th>
                <th className="bg-[#ECFDF5]/60 px-6 py-3.5 text-[#047857]">
                  Karigar Sahayak (ODOP Voice AI)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E5E4]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.dimension} className="hover:bg-[#FAF9F6]/60">
                  <td className="px-6 py-4 font-bold text-[#1C1917]">
                    {row.dimension}
                  </td>
                  <td className="px-6 py-4 text-[#57534E]">
                    <span className="inline-flex items-start gap-2">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500/80" />
                      <span>{row.traditional}</span>
                    </span>
                  </td>
                  <td className="bg-[#ECFDF5]/30 px-6 py-4 font-medium text-[#1C1917]">
                    <span className="inline-flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                      <span>{row.karigar}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Team Credits Footer */}
      <footer className="rounded-3xl border border-[#1E3A8A]/20 bg-gradient-to-br from-[#1C1917] via-[#292524] to-[#1E3A8A] p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FED7AA]">
              <Users className="h-3.5 w-3.5" />
              <span>Hackathon Team Credits</span>
            </div>
            <h2 className="mt-3 font-serif text-2xl font-bold text-white">
              Team Charles Babbage
            </h2>
            <p className="mt-1 flex items-center gap-2 text-sm text-stone-300">
              <GraduationCap className="h-4 w-4 shrink-0 text-[#FED7AA]" />
              <span>Modi Institute of Management and Technology, Kota</span>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FED7AA]">
                Team Leader
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                Sunil Kumar Meena
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FED7AA]">
                Team Members
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                Pawan Kumar Bhagaus &amp; Co-member
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
