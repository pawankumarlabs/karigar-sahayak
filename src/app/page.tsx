'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import type { ActiveTab, Product, ToastMessage } from '@/types/karigar';
import { INITIAL_MARKETPLACE_PRODUCTS } from '@/data/presets';
import Navbar from '@/components/Navbar';
import HomeView from '@/components/HomeView';
import ArtisanStudio from '@/components/ArtisanStudio';
import MarketplaceView from '@/components/MarketplaceView';
import ProvenanceModal from '@/components/ProvenanceModal';
import PitchView from '@/components/PitchView';

const STORAGE_KEY = 'karigar_sahayak_marketplace_v1';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [products, setProducts] = useState<Product[]>(INITIAL_MARKETPLACE_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [hasHydratedStorage, setHasHydratedStorage] = useState(false);

  // Hydration-safe localStorage read (client-only inside useEffect)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed as Product[]);
        }
      }
    } catch {
      // Fallback safely to pre-loaded authentic UP ODOP products
    } finally {
      setHasHydratedStorage(true);
    }
  }, []);

  // Persist user-published items safely after hydration
  useEffect(() => {
    if (!hasHydratedStorage) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors (e.g., large uploaded base64 image)
    }
  }, [products, hasHydratedStorage]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5200);
  }, []);

  const handlePublishProduct = useCallback(
    (newProduct: Product) => {
      const publishedItem: Product = { ...newProduct, isNew: true };
      setProducts((prev) => {
        const withoutDuplicate = prev.filter((p) => p.id !== publishedItem.id);
        return [publishedItem, ...withoutDuplicate];
      });

      showToast({
        title: 'Published to ODOP Marketplace!',
        description: `${publishedItem.titleEn} is now live with QR provenance.`,
        variant: 'success',
        actionLabel: 'View in Marketplace',
        onAction: () => {
          setActiveTab('marketplace');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      });
    },
    [showToast]
  );

  const handleTabChange = useCallback((tab: ActiveTab) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#1C1917]">
      <Navbar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        marketplaceCount={products.length}
      />

      <main className="flex-1">
        {activeTab === 'overview' && (
          <HomeView
            onNavigate={handleTabChange}
            marketplaceCount={products.length}
          />
        )}

        {activeTab === 'studio' && (
          <ArtisanStudio
            onPublishProduct={handlePublishProduct}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'marketplace' && (
          <MarketplaceView
            products={products}
            onSelectProduct={(product) => setSelectedProduct(product)}
          />
        )}

        {activeTab === 'pitch' && <PitchView />}
      </main>

      {/* Subtle Global Footer */}
      <footer className="mt-12 border-t border-[#E7E5E4] bg-white/70 py-5 no-print">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#57534E] sm:flex-row sm:px-6 lg:px-8">
          <p>
            <strong className="font-semibold text-[#1C1917]">Karigar Sahayak</strong>{' '}
            — Voice-First Vernacular AI Cataloging &amp; UP ODOP Provenance Platform
          </p>
          <p>
            Team Charles Babbage · Modi Institute of Management and Technology, Kota
          </p>
        </div>
      </footer>

      {/* Provenance Inspection Modal */}
      <ProvenanceModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Toast Notification Stack */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 no-print"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-[#E7E5E4] bg-white p-4 shadow-lg"
          >
            {toast.variant === 'success' && (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]" />
            )}
            {toast.variant === 'info' && (
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1E3A8A]" />
            )}
            {toast.variant === 'warning' && (
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#C2410C]" />
            )}

            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#1C1917]">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs leading-relaxed text-[#57534E]">
                  {toast.description}
                </p>
              )}
              {toast.actionLabel && toast.onAction && (
                <button
                  type="button"
                  onClick={() => {
                    toast.onAction?.();
                    dismissToast(toast.id);
                  }}
                  className="mt-2 inline-flex items-center rounded-lg bg-[#FFF7ED] px-2.5 py-1 text-xs font-bold text-[#C2410C] hover:bg-[#C2410C] hover:text-white"
                >
                  {toast.actionLabel} →
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-[#57534E] hover:bg-[#FAF9F6] hover:text-[#1C1917]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
