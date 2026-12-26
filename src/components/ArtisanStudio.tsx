'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileJson2,
  ImagePlus,
  Loader2,
  MapPin,
  Mic,
  MicOff,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Upload,
  Wand2,
} from 'lucide-react';
import type {
  CraftImageType,
  DemoPreset,
  Language,
  Product,
  ToastMessage,
} from '@/types/karigar';
import { DEMO_PRESETS } from '@/data/presets';
import {
  buildQrPayload,
  formatOndcJson,
  generateListingFromVoice,
} from '@/lib/aiEngine';
import QrCodeSvg from './QrCodeSvg';
import { CraftArtwork } from './MarketplaceView';

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [altIndex: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface WindowWithSpeech extends Window {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
}

interface ArtisanStudioProps {
  onPublishProduct: (product: Product) => void;
  onShowToast: (toast: Omit<ToastMessage, 'id'>) => void;
}

const LANGUAGES: Array<{ code: Language; label: string; speechLang: string }> = [
  { code: 'hi', label: 'Hindi (हिन्दी)', speechLang: 'hi-IN' },
  { code: 'bho', label: 'Bhojpuri', speechLang: 'hi-IN' },
  { code: 'awa', label: 'Awadhi', speechLang: 'hi-IN' },
  { code: 'hinglish', label: 'Hinglish', speechLang: 'hi-IN' },
  { code: 'en', label: 'English', speechLang: 'en-IN' },
];

const SAMPLE_CRAFTS: Array<{
  type: Exclude<CraftImageType, 'custom'>;
  title: string;
  district: string;
}> = [
  { type: 'saree', title: 'Banarasi Katan Silk', district: 'Varanasi' },
  { type: 'kurta', title: 'Lucknowi Chikankari', district: 'Lucknow' },
  { type: 'brass', title: 'Moradabad Brass', district: 'Moradabad' },
];

const PIPELINE_STEPS = [
  'Transcribing regional dialect...',
  'Extracting craft metadata & GI district...',
  'Benchmarking ODOP fair-market pricing...',
  'Minting QR provenance certificate...',
];

export default function ArtisanStudio({
  onPublishProduct,
  onShowToast,
}: ArtisanStudioProps) {
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('bho');
  const [selectedImageType, setSelectedImageType] = useState<CraftImageType>('saree');
  const [customImageUrl, setCustomImageUrl] = useState<string | undefined>(undefined);
  const [artisanName, setArtisanName] = useState<string>('');
  const [artisanId, setArtisanId] = useState<string>('');
  const [transcript, setTranscript] = useState<string>('');

  const [isDragging, setIsDragging] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(-1);

  const [generatedProduct, setGeneratedProduct] = useState<Product | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);
  const [publishedId, setPublishedId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors during unmount
        }
      }
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleApplyPreset = (preset: DemoPreset) => {
    setSelectedPresetId(preset.id);
    setLanguage(preset.language);
    setSelectedImageType(preset.imageType);
    setCustomImageUrl(undefined);
    setArtisanName(preset.artisanName);
    setArtisanId(preset.artisanId);
    setTranscript(preset.rawTranscript);
    setPublishedId(null);

    onShowToast({
      title: `Loaded ${preset.shortTitle}`,
      description: 'Transcript ready—click "Generate Listing & Provenance" or edit live.',
      variant: 'info',
    });
  };

  const handleImageFile = (file: File | null | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onShowToast({
        title: 'Unsupported file type',
        description: 'Please upload a JPG, PNG, or WebP craft photograph.',
        variant: 'warning',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomImageUrl(reader.result);
        setSelectedImageType('custom');
        onShowToast({
          title: 'Craft photo attached',
          description: `${file.name} loaded safely for listing preview.`,
          variant: 'success',
        });
      }
    };
    reader.onerror = () => {
      onShowToast({
        title: 'Could not read image',
        description: 'Try another image or pick one of the 3 sample craft cards.',
        variant: 'warning',
      });
    };
    reader.readAsDataURL(file);
  };

  const handleToggleRecording = () => {
    if (isRecording && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      setIsRecording(false);
      return;
    }

    if (typeof window === 'undefined') return;

    const speechWindow = window as unknown as WindowWithSpeech;
    const SpeechCtor =
      speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;

    if (!SpeechCtor) {
      onShowToast({
        title: 'Browser voice capture unavailable',
        description:
          'Your browser does not support Web Speech API. Type below or click a Demo Preset above.',
        variant: 'warning',
      });
      return;
    }

    try {
      const recognition = new SpeechCtor();
      const langMeta = LANGUAGES.find((l) => l.code === language);
      recognition.lang = langMeta ? langMeta.speechLang : 'hi-IN';
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let combined = '';
        for (let i = 0; i < event.results.length; i++) {
          combined += event.results[i][0].transcript;
        }
        if (combined.trim()) {
          setSelectedPresetId(null);
          setTranscript(combined.trim());
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        setIsRecording(false);
        const denied =
          event.error === 'not-allowed' || event.error === 'service-not-allowed';
        onShowToast({
          title: denied ? 'Microphone permission denied' : 'Voice capture paused',
          description:
            'You can type directly in the transcript box or try one of the 3 Demo Presets.',
          variant: 'warning',
        });
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsRecording(true);
    } catch {
      setIsRecording(false);
      onShowToast({
        title: 'Could not start microphone',
        description: 'Type directly in the transcript box or click a Demo Preset.',
        variant: 'warning',
      });
    }
  };

  const handleGenerate = () => {
    if (!transcript.trim()) {
      onShowToast({
        title: 'Add a voice note or transcript first',
        description: 'Speak into the mic, type a craft description, or click a Demo Preset.',
        variant: 'warning',
      });
      return;
    }

    if (isRecording && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      setIsRecording(false);
    }

    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    setIsGenerating(true);
    setActiveStepIndex(0);
    setPublishedId(null);
    setCopiedJson(false);

    const stepDelays = [0, 400, 800, 1200];
    stepDelays.forEach((delay, idx) => {
      const id = window.setTimeout(() => {
        setActiveStepIndex(idx);
      }, delay);
      timersRef.current.push(id);
    });

    const finalTimer = window.setTimeout(() => {
      const result = generateListingFromVoice({
        rawTranscript: transcript,
        language,
        selectedImageType,
        customImageUrl,
        artisanName: artisanName || undefined,
        artisanId: artisanId || undefined,
        presetId: selectedPresetId,
      });
      setGeneratedProduct(result);
      setIsGenerating(false);
      setActiveStepIndex(-1);
    }, 1620);

    timersRef.current.push(finalTimer);
  };

  const handleCopyOndcJson = async () => {
    if (!generatedProduct) return;
    const jsonString = JSON.stringify(formatOndcJson(generatedProduct), null, 2);

    try {
      await navigator.clipboard.writeText(jsonString);
      setCopiedJson(true);
      onShowToast({
        title: 'ONDC JSON copied to clipboard',
        description: 'Ready for Beckn / ONDC retail catalog ingestion.',
        variant: 'success',
      });
      const resetId = window.setTimeout(() => setCopiedJson(false), 2200);
      timersRef.current.push(resetId);
    } catch {
      onShowToast({
        title: 'Clipboard access blocked',
        description: 'Please allow clipboard permissions in your browser.',
        variant: 'warning',
      });
    }
  };

  const handlePublish = () => {
    if (!generatedProduct) return;
    onPublishProduct(generatedProduct);
    setPublishedId(generatedProduct.id);
  };

  const qrValue = generatedProduct ? buildQrPayload(generatedProduct) : '';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Studio Header + One-Click Judge Demo Presets */}
      <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
              <Sparkles className="h-3.5 w-3.5" />
              Live Interactive Workbench
            </div>
            <h1 className="mt-2 font-serif text-2xl font-bold text-[#1C1917] sm:text-3xl">
              Artisan Voice-to-ONDC Studio
            </h1>
            <p className="mt-1 text-sm text-[#57534E]">
              Record or load a regional dialect transcript to generate SEO titles,
              fair-market benchmarks, ONDC JSON, and a scannable QR provenance
              certificate.
            </p>
          </div>
        </div>

        {/* 3 Demo Presets Bar */}
        <div className="mt-5 border-t border-[#E7E5E4] pt-4">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#57534E]">
            Try Demo Preset (1-Click for Judges)
          </p>
          <div className="flex flex-wrap gap-2.5">
            {DEMO_PRESETS.map((preset) => {
              const isSelected = selectedPresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-[#C2410C] text-white shadow-sm ring-2 ring-[#C2410C]/30'
                      : 'border border-[#E7E5E4] bg-[#FAF9F6] text-[#1C1917] hover:border-[#C2410C]/50 hover:bg-[#FFF7ED] hover:text-[#C2410C]'
                  }`}
                >
                  <Wand2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{preset.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2-Column Split-Screen Workspace */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT PANEL: Voice & Photo Input */}
        <section className="space-y-5 rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
          {/* Step 1: Photo Uploader + Sample Craft Cards */}
          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-[#57534E]">
                1. Craft Visual / Photo
              </label>
              {customImageUrl && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomImageUrl(undefined);
                    setSelectedImageType('saree');
                  }}
                  className="text-xs font-semibold text-[#C2410C] hover:underline"
                >
                  Remove upload
                </button>
              )}
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleImageFile(e.dataTransfer.files?.[0]);
              }}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              className={`mt-2.5 flex cursor-pointer items-center gap-4 rounded-xl border-2 border-dashed p-3.5 transition-colors ${
                isDragging
                  ? 'border-[#C2410C] bg-[#FFF7ED]'
                  : 'border-[#E7E5E4] bg-[#FAF9F6] hover:border-[#C2410C]/50'
              }`}
            >
              <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-[#E7E5E4]">
                <CraftArtwork
                  imageType={selectedImageType}
                  customImageUrl={customImageUrl}
                  title="Selected craft preview"
                  compact
                  className="h-full w-full"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-xs font-bold text-[#1C1917]">
                  <Upload className="h-3.5 w-3.5 text-[#C2410C]" />
                  Drag &amp; drop craft photo or browse
                </p>
                <p className="mt-0.5 text-[11px] text-[#57534E]">
                  Local preview via FileReader (JPG, PNG, WebP) — or select a
                  sample craft below.
                </p>
              </div>
              <ImagePlus className="hidden h-5 w-5 shrink-0 text-[#57534E]/60 sm:block" />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleImageFile(e.target.files?.[0])}
              />
            </div>

            {/* 3 Sample Craft Cards */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              {SAMPLE_CRAFTS.map((craft) => {
                const active =
                  selectedImageType === craft.type && !customImageUrl;
                return (
                  <button
                    key={craft.type}
                    type="button"
                    onClick={() => {
                      setCustomImageUrl(undefined);
                      setSelectedImageType(craft.type);
                    }}
                    className={`overflow-hidden rounded-xl border text-left transition-all ${
                      active
                        ? 'border-[#C2410C] ring-2 ring-[#C2410C]/20'
                        : 'border-[#E7E5E4] hover:border-[#C2410C]/40'
                    }`}
                  >
                    <CraftArtwork
                      imageType={craft.type}
                      title={craft.title}
                      compact
                      className="h-14 w-full"
                    />
                    <div className="bg-white px-2 py-1.5">
                      <p className="truncate text-[11px] font-bold text-[#1C1917]">
                        {craft.title}
                      </p>
                      <p className="text-[10px] text-[#57534E]">{craft.district}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Language Selector */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-[#57534E]">
              2. Artisan Language / Dialect
            </label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {LANGUAGES.map((lang) => {
                const active = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLanguage(lang.code)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#1E3A8A] text-white shadow-sm'
                        : 'border border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E] hover:border-[#1E3A8A]/40 hover:text-[#1C1917]'
                    }`}
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Live Voice Recorder + Editable Transcript */}
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="artisan-transcript"
                className="text-xs font-bold uppercase tracking-wider text-[#57534E]"
              >
                3. Live Voice Capture &amp; Transcript
              </label>
              <span className="text-[11px] text-[#57534E]">
                Editable before generation
              </span>
            </div>

            <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] p-3">
              <button
                type="button"
                onClick={handleToggleRecording}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition-all ${
                  isRecording
                    ? 'animate-terracotta-pulse bg-[#9A3412]'
                    : 'bg-[#C2410C] hover:bg-[#9A3412]'
                }`}
              >
                {isRecording ? (
                  <>
                    <MicOff className="h-4 w-4" />
                    <span>Stop Recording</span>
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4" />
                    <span>Speak Now</span>
                  </>
                )}
              </button>

              {isRecording ? (
                <div className="flex flex-1 items-center gap-3">
                  <div className="flex h-7 items-center gap-1" aria-hidden="true">
                    {[0, 120, 240, 360, 180, 300, 90].map((delay, i) => (
                      <span
                        key={i}
                        style={{ animationDelay: `${delay}ms` }}
                        className="animate-voice-wave h-full w-1 rounded-full bg-[#C2410C]"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#C2410C]">
                    Listening ({language.toUpperCase()})...
                  </span>
                </div>
              ) : (
                <p className="text-xs text-[#57534E]">
                  Describe craft, material, days taken, and local price in your own
                  words.
                </p>
              )}
            </div>

            <textarea
              id="artisan-transcript"
              rows={4}
              value={transcript}
              onChange={(e) => {
                setSelectedPresetId(null);
                setTranscript(e.target.value);
              }}
              placeholder="Example: Ye shuddh Banarasi Katan silk saree hai, haath se zari ka kaam kiya hai, 15 din lage banane mein. Chaar hazaar tak mil jata hai local bazaar mein."
              className="mt-3 w-full rounded-xl border border-[#E7E5E4] bg-white p-3.5 text-sm leading-relaxed text-[#1C1917] placeholder:text-[#57534E]/60 focus:border-[#C2410C] focus:outline-none focus:ring-2 focus:ring-[#C2410C]/15"
            />
          </div>

          {/* Primary Action Button */}
          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#9A3412] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Processing Vernacular AI Pipeline...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Generate Listing &amp; Provenance</span>
              </>
            )}
          </button>
        </section>

        {/* RIGHT PANEL: Generated Output & Preview */}
        <section className="flex flex-col rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-sm sm:p-6 lg:col-span-7">
          {isGenerating ? (
            <div className="flex flex-1 flex-col items-center justify-center py-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#C2410C] ring-4 ring-[#FFF7ED]/70">
                <Loader2 className="h-7 w-7 animate-spin" />
              </div>
              <h2 className="mt-5 font-serif text-xl font-bold text-[#1C1917]">
                Running Karigar Sahayak AI Pipeline
              </h2>
              <p className="mt-1 text-xs text-[#57534E]">
                Structuring vernacular voice note into ONDC catalog &amp; GI provenance
              </p>

              <div className="mt-6 w-full max-w-md space-y-2.5">
                {PIPELINE_STEPS.map((step, idx) => {
                  const completed = idx < activeStepIndex;
                  const current = idx === activeStepIndex;
                  return (
                    <div
                      key={step}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all ${
                        completed
                          ? 'border-[#047857]/25 bg-[#ECFDF5] text-[#047857]'
                          : current
                            ? 'border-[#C2410C]/35 bg-[#FFF7ED] text-[#C2410C]'
                            : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E]/70'
                      }`}
                    >
                      {completed ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#047857]" />
                      ) : current ? (
                        <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#C2410C]" />
                      ) : (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#E7E5E4]" />
                      )}
                      <span>{step}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : !generatedProduct ? (
            <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[#E7E5E4] bg-[#FAF9F6]/70 px-6 py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#C2410C] shadow-sm ring-1 ring-[#E7E5E4]">
                <Wand2 className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-serif text-2xl font-bold text-[#1C1917]">
                Your Verified Listing Preview Appears Here
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#57534E]">
                Click any of the <strong className="text-[#1C1917]">3 Demo Presets</strong>{' '}
                above or record your own dialect voice note, then press{' '}
                <strong className="text-[#C2410C]">Generate Listing &amp; Provenance</strong>{' '}
                to see instant bilingual cataloging, fair-price benchmarking, and a
                scannable QR certificate.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Top Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1E3A8A] ring-1 ring-inset ring-[#1E3A8A]/15">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Verified GI: {generatedProduct.giTag}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF7ED] px-3 py-1 text-xs font-bold text-[#C2410C]">
                    <MapPin className="h-3.5 w-3.5" />
                    {generatedProduct.district}, UP
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-bold text-[#047857]">
                  <Clock className="h-3.5 w-3.5" />
                  {generatedProduct.craftDays} Days Handcrafted
                </span>
              </div>

              {/* Product Visual + Bilingual Titles */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="overflow-hidden rounded-xl border border-[#E7E5E4] sm:col-span-4">
                  <CraftArtwork
                    imageType={generatedProduct.imageType}
                    customImageUrl={generatedProduct.customImageUrl}
                    title={generatedProduct.titleEn}
                    compact
                    className="h-40 w-full sm:h-full"
                  />
                </div>
                <div className="sm:col-span-8">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
                    {generatedProduct.craftCategory}
                  </p>
                  <h2 className="mt-1 font-serif text-xl font-bold leading-snug text-[#1C1917] sm:text-2xl">
                    {generatedProduct.titleEn}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#57534E]">
                    {generatedProduct.titleHi}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#57534E]">
                    {generatedProduct.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {generatedProduct.materials.map((mat) => (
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

              {/* AI Fair-Price Benchmark Card */}
              <div className="rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                    AI Fair-Price Benchmark
                  </p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-xs font-bold text-[#047857] ring-1 ring-inset ring-[#047857]/20">
                    <TrendingUp className="h-3.5 w-3.5" />+
                    {generatedProduct.pricing.artisanMarginGainPercent}% Higher
                    Artisan Earnings
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#E7E5E4] bg-white p-3">
                    <p className="text-[11px] font-semibold text-[#57534E]">
                      Local Wholesale
                    </p>
                    <p className="mt-1 text-lg font-bold text-[#57534E] line-through decoration-[#C2410C]/50">
                      ₹{generatedProduct.pricing.localWholesaleInr.toLocaleString('en-IN')}
                    </p>
                    <p className="text-[10px] text-[#57534E]">Middleman mandi rate</p>
                  </div>

                  <div className="rounded-xl border-2 border-[#C2410C] bg-[#FFF7ED]/70 p-3 shadow-sm">
                    <p className="text-[11px] font-bold text-[#C2410C]">
                      Karigar Sahayak Fair Retail
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-[#1C1917]">
                      ₹{generatedProduct.pricing.recommendedRetailInr.toLocaleString('en-IN')}
                    </p>
                    <p className="text-[10px] font-medium text-[#9A3412]">
                      Direct-to-buyer ONDC price
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E7E5E4] bg-white p-3">
                    <p className="text-[11px] font-semibold text-[#1E3A8A]">
                      Global Export Benchmark
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-[#1E3A8A]">
                      ${generatedProduct.pricing.exportPriceUsd}
                    </p>
                    <p className="text-[10px] text-[#57534E]">
                      International GI craft tier
                    </p>
                  </div>
                </div>
              </div>

              {/* Authenticity Provenance Card */}
              <div className="rounded-2xl border border-[#1E3A8A]/20 bg-gradient-to-r from-[#EFF6FF]/60 via-white to-[#ECFDF5]/40 p-4">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <div className="shrink-0 rounded-xl border border-[#E7E5E4] bg-white p-2 shadow-sm">
                    <QrCodeSvg value={qrValue} size={112} />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1E3A8A]">
                        <ShieldCheck className="h-4 w-4" />
                        Authenticity Provenance Certificate
                      </span>
                      <span className="rounded-full bg-[#047857] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        ONDC-Ready
                      </span>
                    </div>

                    <p className="truncate font-mono text-xs text-[#1C1917]">
                      <span className="font-sans font-semibold text-[#57534E]">
                        Hash:{' '}
                      </span>
                      {generatedProduct.provenanceHash.slice(0, 14)}…
                      {generatedProduct.provenanceHash.slice(-6)}
                    </p>

                    <div className="grid grid-cols-1 gap-1 text-xs text-[#57534E] sm:grid-cols-2">
                      <p>
                        <strong className="text-[#1C1917]">Artisan:</strong>{' '}
                        {generatedProduct.artisanName}
                      </p>
                      <p className="font-mono text-[11px]">
                        <strong className="font-sans text-[#1C1917]">ID:</strong>{' '}
                        {generatedProduct.artisanId}
                      </p>
                      <p className="sm:col-span-2 font-mono text-[11px] text-[#1E3A8A]">
                        QR Payload: {qrValue}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handlePublish}
                  disabled={publishedId === generatedProduct.id}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#047857] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#065F46] disabled:cursor-default disabled:bg-[#047857]/75"
                >
                  {publishedId === generatedProduct.id ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Published to Marketplace</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Publish to Marketplace</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyOndcJson}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E7E5E4] bg-white px-4 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#1E3A8A]/40 hover:bg-[#EFF6FF] hover:text-[#1E3A8A]"
                >
                  {copiedJson ? (
                    <>
                      <Check className="h-4 w-4 text-[#047857]" />
                      <span className="text-[#047857]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <FileJson2 className="h-4 w-4" />
                      <span>Copy ONDC JSON</span>
                      <Copy className="h-3.5 w-3.5 opacity-60" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
