# Karigar Sahayak — Voice-First Vernacular AI Cataloging & ODOP Provenance Platform

> **Giving Uttar Pradesh’s Artisans a Direct Voice to the Global Market.**  
> Built by **Team Charles Babbage** (Sunil Kumar Meena, Pawan Kumar Bhagaus & Co-member) — *Modi Institute of Management and Technology, Kota*.

---

## Project Vision

Master weavers and craftspeople across Uttar Pradesh’s **One District One Product (ODOP)** clusters (Varanasi, Lucknow, Moradabad, Bhadohi, and Agra) routinely lose **40–60% of their margin** to middlemen and English-only digital cataloging—while machine-made counterfeits erode authentic Geographical Indication (GI) heritage.

**Karigar Sahayak** lets an artisan speak naturally for 20 seconds in **Hindi, Bhojpuri, Awadhi, Hinglish, or English** and instantly generates:

1. **Bilingual SEO Product Listing** (English + Hindi titles, heritage story, extracted materials, craft duration)
2. **AI Fair-Price Benchmark** (Local Wholesale vs. Direct Fair Retail vs. Global Export USD tier + Artisan Margin Gain %)
3. **Scannable QR Provenance Certificate** (Zero-dependency ISO/IEC 18004 SVG QR code + deterministic provenance hash + GI registry tag)
4. **ONDC-Ready Beckn JSON** (One-click copy for Open Network for Digital Commerce ingestion)

---

## System Architecture

```text
+-----------------------+     +-----------------------+     +------------------------+
| 1. Voice Input        | --> | 2. Indic ASR & NLP    | --> | 3. Fair-Price Engine   |
| (Hindi/Bhojpuri/      |     | (Craft, GI District,  |     | (Local Wholesale vs.   |
|  Awadhi/Hinglish/EN)  |     |  Materials & Days)    |     |  Fair Retail & Export) |
+-----------------------+     +-----------------------+     +------------------------+
                                                                        |
                                                                        v
+-----------------------+     +-----------------------+     +------------------------+
| 6. Verified ODOP      | <-- | 5. ONDC-Ready JSON    | <-- | 4. Provenance Hash     |
|    Marketplace &      |     | (Beckn v1.2 Retail    |     | (SHA-like Hash +       |
|    Printable Passport |     |  Catalog Payload)     |     |  Scannable SVG QR)     |
+-----------------------+     +-----------------------+     +------------------------+
```

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS (`Plus Jakarta Sans` + `Playfair Display` via `next/font/google`)
- **Icons**: `lucide-react`
- **Voice Capture**: Browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) with graceful fallback
- **QR Code Engine**: Zero-dependency ISO/IEC 18004 Version 3-L SVG QR generator with Reed-Solomon ECC (`src/components/QrCodeSvg.tsx`)
- **Persistence**: Hydration-safe client-side `localStorage` (zero external API keys or backend DB required)

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ArtisanStudio.tsx
│   ├── HomeView.tsx
│   ├── MarketplaceView.tsx
│   ├── Navbar.tsx
│   ├── PitchView.tsx
│   ├── ProvenanceModal.tsx
│   └── QrCodeSvg.tsx
├── data/
│   └── presets.ts
├── lib/
│   └── aiEngine.ts
└── types/
    └── karigar.ts
```

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Verify production build (TypeScript + ESLint + Next.js bundle)
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deploying to Vercel via GitHub

1. Push this repository to a new GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Karigar Sahayak UP ODOP Voice AI Platform"
   git branch -M main
   git remote add origin https://github.com/<your-username>/karigar-sahayak.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and import your `karigar-sahayak` GitHub repository.
3. Keep the default Next.js build settings (`npm run build`, output `.next`) — **no environment variables are required**.
4. Click **Deploy**. Your live hackathon demo URL will be ready in under 60 seconds.
