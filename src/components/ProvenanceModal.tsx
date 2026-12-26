'use client';

import React, { useEffect, useState } from 'react';
import {
  BadgeCheck,
  Check,
  Clock,
  Copy,
  FileJson2,
  MapPin,
  Printer,
  Quote,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import type { Product } from '@/types/karigar';
import { buildQrPayload, formatOndcJson } from '@/lib/aiEngine';
import QrCodeSvg from './QrCodeSvg';
import { CraftArtwork } from './MarketplaceView';

interface ProvenanceModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProvenanceModal({
  product,
  onClose,
}: ProvenanceModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const qrPayload = buildQrPayload(product);
  const formattedDate = product.createdAt.slice(0, 10);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(
        JSON.stringify(formatOndcJson(product), null, 2)
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="provenance-modal-title"
      onClick={onClose}
    >
      <div
        className="printable-certificate animate-modal-in relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E7E5E4] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Banner */}
        <div className="flex items-center justify-between border-b border-[#E7E5E4] bg-[#FAF9F6] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1E3A8A]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                Karigar Sahayak · ODOP Provenance Passport
              </p>
              <p className="font-mono text-[11px] text-[#57534E]">
                {product.giTag} · Issued {formattedDate}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close provenance modal"
            className="no-print rounded-xl border border-[#E7E5E4] bg-white p-2 text-[#57534E] transition-colors hover:bg-[#FFF7ED] hover:text-[#C2410C]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6">
          {/* Header Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-[#E7E5E4] sm:col-span-5">
              <CraftArtwork
                imageType={product.imageType}
                customImageUrl={product.customImageUrl}
                title={product.titleEn}
                className="h-48 w-full sm:h-full"
              />
            </div>

            <div className="sm:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-2.5 py-1 text-xs font-bold text-[#1E3A8A]">
                  <MapPin className="h-3.5 w-3.5" />
                  {product.district}, Uttar Pradesh
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-xs font-bold text-[#047857]">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Verified Handcrafted
                </span>
              </div>

              <h2
                id="provenance-modal-title"
                className="mt-2.5 font-serif text-2xl font-bold leading-snug text-[#1C1917]"
              >
                {product.titleEn}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#57534E]">
                {product.titleHi}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-[#57534E]">
                {product.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {product.materials.map((mat) => (
                  <span
                    key={mat}
                    className="rounded-md bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] ring-1 ring-inset ring-[#E7E5E4]"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Artisan Voice Quote + Craft Timeline */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#E7E5E4] bg-[#FFF7ED]/50 p-4 sm:col-span-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#C2410C]">
                <Quote className="h-3.5 w-3.5" />
                <span>Original Artisan Voice Note ({product.artisanName})</span>
              </div>
              <p className="mt-2 text-sm italic leading-relaxed text-[#1C1917]">
                “{product.rawQuote}”
              </p>
              <p className="mt-2 font-mono text-[11px] text-[#57534E]">
                Artisan Registry ID: {product.artisanId}
              </p>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#57534E]">
                <Clock className="h-3.5 w-3.5 text-[#C2410C]" />
                <span>Craft Timeline</span>
              </div>
              <p className="mt-2 font-serif text-3xl font-bold text-[#1C1917]">
                {product.craftDays} Days
              </p>
              <p className="mt-1 text-xs text-[#57534E]">
                Handcrafted end-to-end in {product.district} cluster
              </p>
            </div>
          </div>

          {/* Fair-Price Breakdown */}
          <div className="rounded-2xl border border-[#E7E5E4] bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                Fair-Price Transparency Breakdown
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-xs font-bold text-[#047857]">
                <TrendingUp className="h-3.5 w-3.5" />+
                {product.pricing.artisanMarginGainPercent}% Direct Margin Uplift
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-[#FAF9F6] p-3">
                <p className="text-[11px] text-[#57534E]">Local Wholesale</p>
                <p className="mt-1 text-base font-bold text-[#57534E]">
                  ₹{product.pricing.localWholesaleInr.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="rounded-xl border border-[#C2410C]/30 bg-[#FFF7ED] p-3">
                <p className="text-[11px] font-bold text-[#C2410C]">
                  Fair Retail (ONDC)
                </p>
                <p className="mt-1 text-lg font-extrabold text-[#1C1917]">
                  ₹{product.pricing.recommendedRetailInr.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="rounded-xl bg-[#EFF6FF] p-3">
                <p className="text-[11px] font-bold text-[#1E3A8A]">
                  Global Export Tier
                </p>
                <p className="mt-1 text-lg font-extrabold text-[#1E3A8A]">
                  ${product.pricing.exportPriceUsd} USD
                </p>
              </div>
            </div>
          </div>

          {/* Printable Scannable QR Certificate */}
          <div className="rounded-2xl border-2 border-dashed border-[#1E3A8A]/30 bg-[#FAF9F6] p-5">
            <div className="flex flex-col items-center gap-5 sm:flex-row">
              <div className="shrink-0 rounded-2xl border border-[#E7E5E4] bg-white p-3 shadow-sm">
                <QrCodeSvg value={qrPayload} size={148} />
              </div>

              <div className="min-w-0 flex-1 space-y-2 text-center sm:text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-[#047857]">
                  Scannable Authenticity &amp; GI Provenance Certificate
                </p>
                <p className="text-sm font-semibold text-[#1C1917]">
                  Scan this QR code with any camera to verify craft origin and
                  artisan registry ID.
                </p>
                <div className="space-y-1 rounded-xl border border-[#E7E5E4] bg-white p-3 font-mono text-[11px] text-[#1C1917]">
                  <p className="break-all">
                    <span className="font-sans font-semibold text-[#57534E]">
                      QR Payload:{' '}
                    </span>
                    {qrPayload}
                  </p>
                  <p className="break-all">
                    <span className="font-sans font-semibold text-[#57534E]">
                      Provenance Hash:{' '}
                    </span>
                    {product.provenanceHash}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="no-print flex flex-wrap items-center justify-end gap-3 border-t border-[#E7E5E4] pt-4">
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2.5 text-xs font-semibold text-[#1C1917] hover:bg-[#EFF6FF] hover:text-[#1E3A8A]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#047857]" />
                  <span className="text-[#047857]">ONDC JSON Copied!</span>
                </>
              ) : (
                <>
                  <FileJson2 className="h-4 w-4" />
                  <span>Copy ONDC JSON</span>
                  <Copy className="h-3.5 w-3.5 opacity-60" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1E3A8A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#172E6E]"
            >
              <Printer className="h-4 w-4" />
              <span>Print QR Certificate</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
