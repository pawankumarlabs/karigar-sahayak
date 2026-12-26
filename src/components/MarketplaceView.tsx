'use client';

import React, { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Clock,
  MapPin,
  QrCode,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type { CraftImageType, District, Product } from '@/types/karigar';

interface CraftArtworkProps {
  imageType: CraftImageType;
  customImageUrl?: string;
  title: string;
  compact?: boolean;
  className?: string;
}

/**
 * Zero-broken-images craft visual renderer:
 * Displays uploaded custom images with automatic fallback to bespoke inline SVG
 * heritage craft illustrations for Varanasi, Lucknow, Moradabad, Bhadohi, and Agra.
 */
export function CraftArtwork({
  imageType,
  customImageUrl,
  title,
  compact = false,
  className = '',
}: CraftArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageType === 'custom' && customImageUrl && !imgFailed) {
    return (
      <div
        className={`relative overflow-hidden bg-[#FAF9F6] ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={customImageUrl}
          alt={title}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const effectiveType: Exclude<CraftImageType, 'custom'> =
    imageType === 'custom' ? 'saree' : imageType;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {effectiveType === 'saree' && (
        <svg
          viewBox="0 0 400 260"
          className="h-full w-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={title}
        >
          <defs>
            <linearGradient id="sareeBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7C1D24" />
              <stop offset="55%" stopColor="#991B1B" />
              <stop offset="100%" stopColor="#5B1218" />
            </linearGradient>
            <linearGradient id="zariGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#FEF3C7" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#sareeBg)" />
          {/* Silk Drape Folds */}
          <path d="M0 40 Q120 10 260 45 T400 30 L400 260 L0 260 Z" fill="rgba(255,255,255,0.04)" />
          <path d="M0 110 Q150 75 280 120 T400 95 L400 260 L0 260 Z" fill="rgba(0,0,0,0.12)" />
          {/* Zari Pallu Border */}
          <rect x="0" y="196" width="400" height="44" fill="url(#zariGold)" opacity="0.92" />
          <rect x="0" y="202" width="400" height="4" fill="#7C1D24" />
          <rect x="0" y="230" width="400" height="4" fill="#7C1D24" />
          {/* Woven Booti Diamond Motifs */}
          {[55, 130, 205, 280, 350].map((cx) => (
            <g key={cx}>
              <path
                d={`M${cx} 52 L${cx + 12} 66 L${cx} 80 L${cx - 12} 66 Z`}
                fill="none"
                stroke="#FDE68A"
                strokeWidth="1.6"
                opacity="0.85"
              />
              <circle cx={cx} cy="66" r="3.5" fill="#FDE68A" />
              <path
                d={`M${cx - 25} 122 L${cx - 15} 134 L${cx - 25} 146 L${cx - 35} 134 Z`}
                fill="none"
                stroke="#FDE68A"
                strokeWidth="1.4"
                opacity="0.7"
              />
              <circle cx={cx} cy="218" r="5" fill="#7C1D24" />
            </g>
          ))}
          {!compact && (
            <text
              x="22"
              y="32"
              fill="#FEF3C7"
              fontSize="11"
              fontWeight="700"
              letterSpacing="2"
              opacity="0.88"
            >
              VARANASI · KATAN SILK ZARI
            </text>
          )}
        </svg>
      )}

      {effectiveType === 'kurta' && (
        <svg
          viewBox="0 0 400 260"
          className="h-full w-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={title}
        >
          <defs>
            <linearGradient id="mulmulBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EFF6FF" />
              <stop offset="50%" stopColor="#E0ECFF" />
              <stop offset="100%" stopColor="#DBEAFE" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#mulmulBg)" />
          {/* Delicate Chikankari Floral Yoke Medallion */}
          <g stroke="#1E3A8A" fill="none" opacity="0.8">
            <circle cx="200" cy="135" r="58" strokeWidth="1.4" strokeDasharray="3 3" />
            <circle cx="200" cy="135" r="36" strokeWidth="1.6" />
            <circle cx="200" cy="135" r="14" strokeWidth="1.5" fill="#FFFFFF" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 200 135)`}>
                <path
                  d="M200 98 Q211 114 200 124 Q189 114 200 98 Z"
                  fill="#FFFFFF"
                  stroke="#1E3A8A"
                  strokeWidth="1.3"
                />
                <circle cx="200" cy="84" r="3" fill="#1E3A8A" />
              </g>
            ))}
          </g>
          {/* Side Paisley Vine */}
          {[72, 328].map((x) => (
            <g key={x} stroke="#1E3A8A" strokeWidth="1.3" fill="none" opacity="0.55">
              <path d={`M${x} 55 Q${x + 12} 95 ${x} 135 T${x} 215`} />
              <circle cx={x} cy="95" r="5" fill="#FFFFFF" />
              <circle cx={x} cy="175" r="5" fill="#FFFFFF" />
            </g>
          ))}
          {!compact && (
            <text
              x="22"
              y="32"
              fill="#1E3A8A"
              fontSize="11"
              fontWeight="700"
              letterSpacing="2"
              opacity="0.85"
            >
              LUCKNOW · MULMUL CHIKANKARI
            </text>
          )}
        </svg>
      )}

      {effectiveType === 'brass' && (
        <svg
          viewBox="0 0 400 260"
          className="h-full w-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={title}
        >
          <defs>
            <linearGradient id="brassRoom" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#292524" />
              <stop offset="100%" stopColor="#1C1917" />
            </linearGradient>
            <linearGradient id="brassMetal" x1="0" y1="0" x2="1" y2="0.8">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="40%" stopColor="#D97706" />
              <stop offset="80%" stopColor="#92400E" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill="url(#brassRoom)" />
          <ellipse cx="200" cy="212" rx="115" ry="16" fill="rgba(0,0,0,0.45)" />
          {/* Urli Bowl Silhouette */}
          <path
            d="M95 118 C95 182 142 206 200 206 C258 206 305 182 305 118 Z"
            fill="url(#brassMetal)"
          />
          <ellipse cx="200" cy="118" rx="108" ry="22" fill="#B45309" stroke="#FDE68A" strokeWidth="2.5" />
          <ellipse cx="200" cy="118" rx="90" ry="14" fill="#451A03" />
          {/* Floating Marigold & Lotus Accents */}
          <circle cx="176" cy="118" r="8" fill="#F97316" />
          <circle cx="222" cy="121" r="7" fill="#FBBF24" />
          <circle cx="200" cy="114" r="6" fill="#FB7185" />
          {/* Hand-Engraved Nakkashi Scallops */}
          <path
            d="M118 144 Q138 162 158 144 Q178 162 200 144 Q222 162 242 144 Q262 162 282 144"
            fill="none"
            stroke="#FEF3C7"
            strokeWidth="2"
            opacity="0.8"
          />
          {!compact && (
            <text
              x="22"
              y="32"
              fill="#FDE68A"
              fontSize="11"
              fontWeight="700"
              letterSpacing="2"
              opacity="0.88"
            >
              MORADABAD · PEETAL NAKKASHI
            </text>
          )}
        </svg>
      )}

      {effectiveType === 'carpet' && (
        <svg
          viewBox="0 0 400 260"
          className="h-full w-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={title}
        >
          <rect width="400" height="260" fill="#7C2D12" />
          <rect x="20" y="18" width="360" height="224" fill="#9A3412" stroke="#FDE68A" strokeWidth="3" />
          <rect x="34" y="32" width="332" height="196" fill="#1E3A8A" stroke="#FED7AA" strokeWidth="1.5" />
          {/* Central Hand-Knotted Geometric Medallion */}
          <polygon
            points="200,56 276,130 200,204 124,130"
            fill="#C2410C"
            stroke="#FDE68A"
            strokeWidth="2.5"
          />
          <polygon
            points="200,82 248,130 200,178 152,130"
            fill="#FFF7ED"
            stroke="#1E3A8A"
            strokeWidth="2"
          />
          <polygon points="200,104 226,130 200,156 174,130" fill="#047857" />
          {/* Corner Spandrels */}
          <circle cx="70" cy="68" r="14" fill="none" stroke="#FDE68A" strokeWidth="2" />
          <circle cx="330" cy="68" r="14" fill="none" stroke="#FDE68A" strokeWidth="2" />
          <circle cx="70" cy="192" r="14" fill="none" stroke="#FDE68A" strokeWidth="2" />
          <circle cx="330" cy="192" r="14" fill="none" stroke="#FDE68A" strokeWidth="2" />
          {!compact && (
            <text
              x="44"
              y="52"
              fill="#FEF3C7"
              fontSize="10"
              fontWeight="700"
              letterSpacing="1.8"
            >
              BHADOHI · HAND-KNOTTED CARPET
            </text>
          )}
        </svg>
      )}

      {effectiveType === 'marble' && (
        <svg
          viewBox="0 0 400 260"
          className="h-full w-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={title}
        >
          <defs>
            <radialGradient id="marblePlate" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="78%" stopColor="#F5F5F4" />
              <stop offset="100%" stopColor="#E7E5E4" />
            </radialGradient>
          </defs>
          <rect width="400" height="260" fill="#292524" />
          <circle cx="200" cy="134" r="96" fill="url(#marblePlate)" stroke="#D6D3D1" strokeWidth="3" />
          <circle cx="200" cy="134" r="78" fill="none" stroke="#047857" strokeWidth="1.5" strokeDasharray="4 4" />
          {/* Pietra Dura Floral Inlay */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 200 134)`}>
              <path
                d="M200 72 Q216 100 200 120 Q184 100 200 72 Z"
                fill="#1E3A8A"
                opacity="0.9"
              />
              <path
                d="M200 84 Q208 102 200 116 Q192 102 200 84 Z"
                fill="#047857"
              />
              <circle cx="200" cy="64" r="4" fill="#C2410C" />
            </g>
          ))}
          <circle cx="200" cy="134" r="12" fill="#C2410C" />
          <circle cx="200" cy="134" r="5" fill="#FDE68A" />
          {!compact && (
            <text
              x="22"
              y="30"
              fill="#E7E5E4"
              fontSize="11"
              fontWeight="700"
              letterSpacing="2"
            >
              AGRA · PIETRA DURA MARBLE
            </text>
          )}
        </svg>
      )}
    </div>
  );
}

interface MarketplaceViewProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

const DISTRICTS: Array<'All' | District> = [
  'All',
  'Varanasi',
  'Lucknow',
  'Moradabad',
  'Bhadohi',
  'Agra',
];

export default function MarketplaceView({
  products,
  onSelectProduct,
}: MarketplaceViewProps) {
  const [selectedDistrict, setSelectedDistrict] = useState<'All' | District>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesDistrict =
        selectedDistrict === 'All' || item.district === selectedDistrict;
      if (!matchesDistrict) return false;
      if (!q) return true;
      return (
        item.titleEn.toLowerCase().includes(q) ||
        item.titleHi.toLowerCase().includes(q) ||
        item.craftCategory.toLowerCase().includes(q) ||
        item.artisanName.toLowerCase().includes(q) ||
        item.district.toLowerCase().includes(q) ||
        item.giTag.toLowerCase().includes(q) ||
        item.materials.some((m) => m.toLowerCase().includes(q))
      );
    });
  }, [products, selectedDistrict, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1E3A8A]">
            <BadgeCheck className="h-3.5 w-3.5" />
            UP ODOP Verified Registry
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
            Verified Artisan Marketplace
          </h1>
          <p className="mt-1.5 text-sm text-[#57534E]">
            Every listing carries direct-to-artisan fair pricing and a scannable QR
            provenance certificate. Click any craft to inspect its authenticity
            record.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search craft, material, artisan..."
            aria-label="Search marketplace crafts"
            className="w-full rounded-xl border border-[#E7E5E4] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1C1917] placeholder:text-[#57534E]/70 focus:border-[#C2410C] focus:outline-none focus:ring-2 focus:ring-[#C2410C]/15"
          />
        </div>
      </div>

      {/* District Filter Chips */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {DISTRICTS.map((district) => {
          const isActive = selectedDistrict === district;
          const count =
            district === 'All'
              ? products.length
              : products.filter((p) => p.district === district).length;

          return (
            <button
              key={district}
              type="button"
              onClick={() => setSelectedDistrict(district)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-[#1C1917] text-white shadow-sm'
                  : 'border border-[#E7E5E4] bg-white text-[#57534E] hover:border-[#C2410C]/40 hover:text-[#1C1917]'
              }`}
            >
              <span>{district}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#FAF9F6] text-[#57534E]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[#E7E5E4] bg-white px-6 py-16 text-center">
          <p className="font-serif text-xl font-semibold text-[#1C1917]">
            No verified crafts match your filter
          </p>
          <p className="mt-1.5 text-sm text-[#57534E]">
            Try selecting “All” districts or clearing your search query.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedDistrict('All');
              setSearchQuery('');
            }}
            className="mt-4 rounded-xl bg-[#C2410C] px-4 py-2 text-xs font-bold text-white hover:bg-[#9A3412]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              onClick={() => onSelectProduct(product)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProduct(product);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Inspect provenance for ${product.titleEn}`}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C2410C]/40 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#C2410C]"
            >
              {/* Visual Header */}
              <div className="relative h-48 w-full overflow-hidden">
                <CraftArtwork
                  imageType={product.imageType}
                  customImageUrl={product.customImageUrl}
                  title={product.titleEn}
                  className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                />

                {/* Top Overlay Badges */}
                <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#1E3A8A] shadow-sm backdrop-blur-sm">
                    <MapPin className="h-3 w-3" />
                    {product.district}
                  </span>
                  {product.isNew && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#047857] px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                      <Sparkles className="h-3 w-3" />
                      Just Published
                    </span>
                  )}
                </div>

                {/* GI Code Pill */}
                <div className="absolute bottom-3 right-3 rounded-lg bg-[#1C1917]/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#FFF7ED] backdrop-blur-sm">
                  {product.giTag}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
                  {product.craftCategory}
                </p>
                <h2 className="mt-1 line-clamp-2 font-serif text-lg font-bold leading-snug text-[#1C1917] group-hover:text-[#C2410C]">
                  {product.titleEn}
                </h2>
                <p className="mt-1 line-clamp-1 text-xs text-[#57534E]">
                  {product.titleHi}
                </p>

                {/* Artisan & Craft Duration */}
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#57534E]">
                  <span className="font-medium text-[#1C1917]">
                    By {product.artisanName}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#C2410C]" />
                    {product.craftDays} Days
                  </span>
                </div>

                {/* Materials */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {product.materials.slice(0, 3).map((mat) => (
                    <span
                      key={mat}
                      className="rounded-md bg-[#FAF9F6] px-2 py-0.5 text-[11px] font-medium text-[#57534E] ring-1 ring-inset ring-[#E7E5E4]"
                    >
                      {mat}
                    </span>
                  ))}
                </div>

                {/* Fair-Price Footer */}
                <div className="mt-auto pt-4">
                  <div className="flex items-end justify-between border-t border-[#E7E5E4] pt-3.5">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#57534E]">
                        Fair Retail Price
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-extrabold text-[#1C1917]">
                          ₹{product.pricing.recommendedRetailInr.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs font-medium text-[#57534E]">
                          / ${product.pricing.exportPriceUsd} USD
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#ECFDF5] px-2 py-1 text-[11px] font-bold text-[#047857]">
                      <TrendingUp className="h-3 w-3" />+
                      {product.pricing.artisanMarginGainPercent}%
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between rounded-xl bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-[#1E3A8A] transition-colors group-hover:bg-[#EFF6FF]">
                    <span className="inline-flex items-center gap-1.5">
                      <QrCode className="h-3.5 w-3.5" />
                      Inspect QR Provenance
                    </span>
                    <span className="font-mono text-[10px] text-[#57534E]">
                      {product.provenanceHash.slice(0, 8)}…
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
