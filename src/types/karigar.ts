export type Language = 'hi' | 'bho' | 'awa' | 'hinglish' | 'en';

export type District = 'Varanasi' | 'Lucknow' | 'Moradabad' | 'Bhadohi' | 'Agra';

export type CraftImageType = 'saree' | 'kurta' | 'brass' | 'carpet' | 'marble' | 'custom';

export type ActiveTab = 'overview' | 'studio' | 'marketplace' | 'pitch';

export interface ProductPricing {
  localWholesaleInr: number;
  recommendedRetailInr: number;
  exportPriceUsd: number;
  artisanMarginGainPercent: number;
}

export interface Product {
  id: string;
  titleEn: string;
  titleHi: string;
  district: District;
  craftCategory: string;
  giTag: string;
  artisanName: string;
  artisanId: string;
  rawQuote: string;
  description: string;
  materials: string[];
  craftDays: number;
  pricing: ProductPricing;
  provenanceHash: string;
  createdAt: string;
  imageType: CraftImageType;
  customImageUrl?: string;
  language: Language;
  isNew?: boolean;
}

export interface DemoPreset {
  id: string;
  label: string;
  shortTitle: string;
  district: District;
  language: Language;
  imageType: Exclude<CraftImageType, 'custom'>;
  artisanName: string;
  artisanId: string;
  rawTranscript: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'info' | 'warning';
  actionLabel?: string;
  onAction?: () => void;
}

export interface OndcCatalogPayload {
  context: {
    domain: string;
    country: string;
    city: string;
    action: string;
    core_version: string;
    bpp_id: string;
    timestamp: string;
  };
  message: {
    catalog: {
      'bpp/descriptor': {
        name: string;
        short_desc: string;
      };
      'bpp/providers': Array<{
        id: string;
        descriptor: {
          name: string;
          short_desc: string;
        };
        locations: Array<{
          id: string;
          district: District;
          state: string;
          gi_registry_code: string;
        }>;
        items: Array<{
          id: string;
          descriptor: {
            name: string;
            name_hi: string;
            long_desc: string;
            category: string;
          };
          price: {
            currency: string;
            value: string;
            local_wholesale_inr: number;
            export_benchmark_usd: number;
          };
          tags: Array<{
            code: string;
            list: Array<{ code: string; value: string }>;
          }>;
        }>;
      }>;
    };
  };
}
