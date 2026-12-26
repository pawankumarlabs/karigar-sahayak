'use client';

import React, { useState } from 'react';
import {
  LayoutGrid,
  Menu,
  Mic,
  Presentation,
  Sparkles,
  Store,
  X,
} from 'lucide-react';
import type { ActiveTab } from '@/types/karigar';

interface NavbarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  marketplaceCount: number;
}

export default function Navbar({
  activeTab,
  onTabChange,
  marketplaceCount,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{
    id: ActiveTab;
    label: string;
    icon: React.ReactNode;
    badge?: React.ReactNode;
  }> = [
    {
      id: 'overview',
      label: 'Overview',
      icon: <LayoutGrid className="h-4 w-4" />,
    },
    {
      id: 'studio',
      label: 'Artisan Studio',
      icon: <Mic className="h-4 w-4" />,
      badge: (
        <span className="ml-1.5 inline-flex items-center rounded-full bg-[#FFF7ED] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#C2410C] ring-1 ring-inset ring-[#C2410C]/20">
          Live Demo
        </span>
      ),
    },
    {
      id: 'marketplace',
      label: 'Marketplace',
      icon: <Store className="h-4 w-4" />,
      badge: (
        <span className="ml-1.5 inline-flex min-w-[22px] items-center justify-center rounded-full bg-[#EFF6FF] px-1.5 py-0.5 text-[11px] font-bold text-[#1E3A8A] ring-1 ring-inset ring-[#1E3A8A]/15">
          {marketplaceCount}
        </span>
      ),
    },
    {
      id: 'pitch',
      label: 'Pitch & Architecture',
      icon: <Presentation className="h-4 w-4" />,
    },
  ];

  const handleSelect = (tab: ActiveTab) => {
    onTabChange(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-[#FAF9F6]/95 backdrop-blur-md no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C2410C] to-[#9A3412] text-white shadow-sm ring-1 ring-[#C2410C]/20 transition-transform duration-200 group-hover:scale-[1.03]">
            {/* Stylized Loom & Spark Emblem */}
            <svg
              viewBox="0 0 32 32"
              className="h-6 w-6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M6 10H26M6 16H26M6 22H26"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M11 6V26M21 6V26"
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M16 7L18.4 13.6L25 16L18.4 18.4L16 25L13.6 18.4L7 16L13.6 13.6L16 7Z"
                fill="#FFF7ED"
              />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-lg font-bold tracking-tight text-[#1C1917] sm:text-xl">
                Karigar Sahayak
              </span>
              <Sparkles className="hidden h-3.5 w-3.5 text-[#C2410C] sm:inline" />
            </div>
            <p className="truncate text-[11px] font-medium tracking-wide text-[#57534E]">
              ODOP Voice AI &amp; Provenance
            </p>
          </div>
        </button>

        {/* Desktop Tab Switcher */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-xl border border-[#E7E5E4] bg-white p-1 shadow-sm lg:flex"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-[#1C1917] text-white shadow-sm'
                    : 'text-[#57534E] hover:bg-[#FAF9F6] hover:text-[#1C1917]'
                }`}
              >
                <span className={isActive ? 'text-[#FFF7ED]' : 'text-[#57534E]'}>
                  {item.icon}
                </span>
                <span className="ml-2">{item.label}</span>
                {item.badge}
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="inline-flex items-center justify-center rounded-lg border border-[#E7E5E4] bg-white p-2 text-[#1C1917] hover:bg-[#FFF7ED] lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Horizontal Scrollable Pill Strip for Medium/Small Screens */}
      <div className="border-t border-[#E7E5E4]/80 bg-white/80 px-4 py-2 lg:hidden">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`inline-flex shrink-0 items-center rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#C2410C] text-white shadow-sm'
                    : 'border border-[#E7E5E4] bg-white text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {item.icon}
                <span className="ml-1.5">{item.label}</span>
                {item.id === 'marketplace' && (
                  <span
                    className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-[#EFF6FF] text-[#1E3A8A]'
                    }`}
                  >
                    {marketplaceCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Expandable Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E7E5E4] bg-white px-4 py-3 shadow-md lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#FFF7ED] text-[#C2410C] ring-1 ring-[#C2410C]/20'
                      : 'text-[#1C1917] hover:bg-[#FAF9F6]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.badge}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
