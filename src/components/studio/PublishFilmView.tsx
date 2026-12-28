import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  FileText,
  Film,
  Image as ImageIcon,
  Landmark,
  Tv,
  Upload,
} from 'lucide-react';
import {
  CREATOR_REVENUE_SHARE_PCT,
  PLATFORM_FEE_PCT,
  SYNDICATION_PLATFORMS,
  TZS_PER_USD,
  formatTzs,
} from '../../data/films';
import type { WireTransferDetails } from '../../types/film';

export interface PublishPayload {
  title: string;
  director: string;
  cast: string;
  genre: string;
  language: string;
  country: string;
  year: number;
  runtimeMinutes: number;
  synopsis: string;
  rentalPriceUsd: number;
  buyPriceUsd: number;
  rentalPriceTzs: number;
  buyPriceTzs: number;
  creatorSharePct: number;
  posterFileName?: string;
  keyArtFileName?: string;
  masterFileName?: string;
  subtitleFileName?: string;
  trailerUrl?: string;
  syndicationPlatforms: string[];
  rightsConfirmed: boolean;
  status: 'draft' | 'in_review';
}

interface PublishFilmViewProps {
  wireDetails: WireTransferDetails;
  wireSaved: boolean;
  isSignedIn: boolean;
  savingFilm: boolean;
  savingWire: boolean;
  onSaveWire: (details: WireTransferDetails) => Promise<void>;
  onSubmitFilm: (payload: PublishPayload) => Promise<void>;
  onRequireSignIn: () => void;
}

const STEPS = [
  { id: 1, label: '1. Movie Details' },
  { id: 2, label: '2. Upload Assets' },
  { id: 3, label: '3. Payment & Pricing' },
  { id: 4, label: '4. Distribution & Syndication' },
];

export function PublishFilmView({
  wireDetails,
  wireSaved,
  isSignedIn,
  savingFilm,
  savingWire,
  onSaveWire,
  onSubmitFilm,
  onRequireSignIn,
}: PublishFilmViewProps) {
  const [title, setTitle] = useState('Siri ya Nyika (The Secret of the Savanna)');
  const [synopsis, setSynopsis] = useState(
    'In the vast miombo woodlands, a local tracker uncovers a forgotten relic while navigating community conflict and wildlife conservation.'
  );
  const [genre, setGenre] = useState('Drama / Thriller');
  const [language, setLanguage] = useState('Swahili (English Subtitles)');
  const [country, setCountry] = useState('Tanzania');
  const [runtime, setRuntime] = useState('114');
  const [year, setYear] = useState('2026');
  const [director, setDirector] = useState('Khamis Juma');
  const [cast, setCast] = useState('Amina Selemani, Juma Issa');
  const [trailerUrl, setTrailerUrl] = useState('');

  // Local asset selection previews (metadata stored in Firestore, never huge blobs)
  const [posterFile, setPosterFile] = useState<string>('');
  const [posterPreview, setPosterPreview] = useState<string>(
    '/src/assets/images/poster_siri_ya_nyika_1798497641696.jpg'
  );
  const [keyArtFile, setKeyArtFile] = useState<string>('');
  const [keyArtPreview, setKeyArtPreview] = useState<string>(
    '/src/assets/images/hero_siri_ya_nyika_1798497641157.jpg'
  );
  const [masterFile, setMasterFile] = useState<string>('siri_ya_nyika_master_1080p.mp4');
  const [subtitleFile, setSubtitleFile] = useState<string>('siri_ya_nyika_en.srt');

  // Pricing (dual USD & TZS)
  const [rentalPriceUsd, setRentalPriceUsd] = useState('2.99');
  const [buyPriceUsd, setBuyPriceUsd] = useState('7.99');

  // Banking state synced from parent
  const [bankForm, setBankForm] = useState<WireTransferDetails>(wireDetails);
  useEffect(() => {
    setBankForm(wireDetails);
  }, [wireDetails]);

  // Syndication platforms
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([
    'neliplay-global-tvod',
    'azam-tv',
    'amazon-prime-direct',
  ]);
  const [rightsConfirmed, setRightsConfirmed] = useState(false);

  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  const [wireFeedback, setWireFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  const posterInputRef = useRef<HTMLInputElement>(null);
  const keyArtInputRef = useRef<HTMLInputElement>(null);
  const masterInputRef = useRef<HTMLInputElement>(null);
  const subInputRef = useRef<HTMLInputElement>(null);
  const posterBlobRef = useRef<string | null>(null);
  const keyArtBlobRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (posterBlobRef.current) URL.revokeObjectURL(posterBlobRef.current);
      if (keyArtBlobRef.current) URL.revokeObjectURL(keyArtBlobRef.current);
    };
  }, []);

  const rentalUsdNum = Math.max(0.99, Number(rentalPriceUsd) || 2.99);
  const buyUsdNum = Math.max(1.99, Number(buyPriceUsd) || 7.99);
  const creatorSaleShareUsd = useMemo(
    () => (buyUsdNum * CREATOR_REVENUE_SHARE_PCT) / 100,
    [buyUsdNum]
  );

  const activeStep = useMemo(() => {
    if (selectedPlatforms.length > 0 && wireSaved) return 4;
    if (buyUsdNum > 0) return 3;
    if (masterFile) return 2;
    return 1;
  }, [selectedPlatforms.length, wireSaved, buyUsdNum, masterFile]);

  const togglePlatform = (id: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleSaveBankClick = async () => {
    setWireFeedback(null);
    if (!isSignedIn) {
      onRequireSignIn();
      return;
    }
    const swiftClean = bankForm.swiftCode.trim().toUpperCase();
    if (
      !bankForm.accountHolder.trim() ||
      !bankForm.bankName.trim() ||
      !bankForm.accountNumber.trim()
    ) {
      setWireFeedback({
        type: 'error',
        text: 'Enter account holder, bank name, and account number/IBAN.',
      });
      return;
    }
    if (!/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(swiftClean)) {
      setWireFeedback({
        type: 'error',
        text: 'SWIFT / BIC must be 8 or 11 characters (e.g., CORUTZTZ).',
      });
      return;
    }
    try {
      await onSaveWire({ ...bankForm, swiftCode: swiftClean });
      setWireFeedback({
        type: 'success',
        text: 'Wire transfer details saved securely to your studio account.',
      });
    } catch (err) {
      setWireFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not save bank details.',
      });
    }
  };

  const handlePublish = async (status: 'draft' | 'in_review') => {
    setFeedback(null);
    if (!isSignedIn) {
      onRequireSignIn();
      return;
    }
    if (!title.trim() || !director.trim() || synopsis.trim().length < 10) {
      setFeedback({
        type: 'error',
        text: 'Complete the film title, director, and synopsis (at least 10 characters).',
      });
      return;
    }
    if (status === 'in_review' && !rightsConfirmed) {
      setFeedback({
        type: 'error',
        text: 'Confirm that you own distribution rights and music clearances before submitting.',
      });
      return;
    }
    if (trailerUrl.trim()) {
      try {
        const parsed = new URL(trailerUrl.trim());
        if (parsed.protocol !== 'https:') {
          setFeedback({
            type: 'error',
            text: 'Trailer link must begin with https://',
          });
          return;
        }
      } catch {
        setFeedback({ type: 'error', text: 'Enter a valid HTTPS trailer URL.' });
        return;
      }
    }

    try {
      await onSubmitFilm({
        title: title.trim().slice(0, 160),
        director: director.trim().slice(0, 160),
        cast: cast.trim().slice(0, 300),
        genre,
        language,
        country: country.trim().slice(0, 100) || 'Tanzania',
        year: Math.min(2035, Math.max(1900, Number(year) || 2026)),
        runtimeMinutes: Math.min(600, Math.max(1, Number(runtime) || 90)),
        synopsis: synopsis.trim().slice(0, 1600),
        rentalPriceUsd: rentalUsdNum,
        buyPriceUsd: buyUsdNum,
        rentalPriceTzs: Math.round((rentalUsdNum * TZS_PER_USD) / 500) * 500,
        buyPriceTzs: Math.round((buyUsdNum * TZS_PER_USD) / 500) * 500,
        creatorSharePct: CREATOR_REVENUE_SHARE_PCT,
        posterFileName: posterFile || 'poster_3x4.jpg',
        keyArtFileName: keyArtFile || 'key_art_16x9.jpg',
        masterFileName: masterFile || undefined,
        subtitleFileName: subtitleFile || undefined,
        trailerUrl: trailerUrl.trim() || undefined,
        syndicationPlatforms: selectedPlatforms.slice(0, 10),
        rightsConfirmed,
        status,
      });
      setFeedback({
        type: 'success',
        text:
          status === 'draft'
            ? `"${title.trim()}" saved as draft in your Neliplay Studio.`
            : `"${title.trim()}" submitted for review and syndication packaging.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to save submission.',
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* 4-Step Progress Bar & Header Actions */}
      <div className="flex flex-col gap-5 rounded-[4px] border border-white/10 bg-[#121215] px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {STEPS.map((step) => {
            const done = step.id <= activeStep;
            return (
              <div key={step.id} className="flex items-center gap-2 text-xs">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold ${
                    done
                      ? 'bg-[#E11D74] text-white'
                      : 'border border-white/20 text-[#9A9AA2]'
                  }`}
                >
                  {done ? <Check className="h-3 w-3 stroke-[2.5]" /> : step.id}
                </span>
                <span
                  className={
                    step.id === activeStep
                      ? 'font-semibold text-[#F4F4F5]'
                      : 'text-[#9A9AA2]'
                  }
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            disabled={savingFilm}
            onClick={() => void handlePublish('draft')}
            className="btn-outline rounded-[3px] px-4 py-2 text-xs font-medium whitespace-nowrap disabled:opacity-50"
          >
            Save Draft
          </button>
          <button
            type="button"
            disabled={savingFilm}
            onClick={() => void handlePublish('in_review')}
            className="btn-brand rounded-[3px] px-4 py-2 text-xs font-semibold whitespace-nowrap disabled:opacity-50"
          >
            {savingFilm ? 'Saving...' : 'Submit for Review'}
          </button>
        </div>
      </div>

      {/* 3-Column Studio Workspace */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Column 1: Movie Information & Assets */}
        <section className="space-y-4 rounded-[4px] border border-white/10 bg-[#121215] p-5 xl:col-span-4">
          <div className="border-b border-white/10 pb-3">
            <h2 className="text-xs font-semibold tracking-wider text-[#F4F4F5]">
              1. Movie Information &amp; Assets
            </h2>
          </div>

          <div className="space-y-3.5">
            <div>
              <label htmlFor="pub-title" className="block text-xs text-[#9A9AA2]">
                Title
              </label>
              <input
                id="pub-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-sm text-[#F4F4F5]"
              />
            </div>

            <div>
              <label htmlFor="pub-synopsis" className="block text-xs text-[#9A9AA2]">
                Logline / Synopsis
              </label>
              <textarea
                id="pub-synopsis"
                rows={3}
                value={synopsis}
                onChange={(e) => setSynopsis(e.target.value)}
                className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-sm leading-relaxed text-[#F4F4F5]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="pub-genre" className="block text-xs text-[#9A9AA2]">
                  Genre
                </label>
                <select
                  id="pub-genre"
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs text-[#F4F4F5]"
                >
                  <option>Drama / Thriller</option>
                  <option>Neo-Noir / Thriller</option>
                  <option>Romantic Drama</option>
                  <option>Documentary</option>
                  <option>Comedy</option>
                  <option>Historical Drama</option>
                </select>
              </div>
              <div>
                <label htmlFor="pub-lang" className="block text-xs text-[#9A9AA2]">
                  Language
                </label>
                <select
                  id="pub-lang"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs text-[#F4F4F5]"
                >
                  <option>Swahili (English Subtitles)</option>
                  <option>Swahili / English</option>
                  <option>English</option>
                  <option>French (Subtitled)</option>
                  <option>Swahili</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label htmlFor="pub-runtime" className="block text-xs text-[#9A9AA2]">
                  Runtime (min)
                </label>
                <input
                  id="pub-runtime"
                  type="number"
                  min={1}
                  max={600}
                  value={runtime}
                  onChange={(e) => setRuntime(e.target.value)}
                  className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs tabular-nums text-[#F4F4F5]"
                />
              </div>
              <div>
                <label htmlFor="pub-year" className="block text-xs text-[#9A9AA2]">
                  Year
                </label>
                <input
                  id="pub-year"
                  type="number"
                  min={1900}
                  max={2035}
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs tabular-nums text-[#F4F4F5]"
                />
              </div>
              <div>
                <label htmlFor="pub-country" className="block text-xs text-[#9A9AA2]">
                  Country
                </label>
                <input
                  id="pub-country"
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs text-[#F4F4F5]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="pub-director" className="block text-xs text-[#9A9AA2]">
                  Director
                </label>
                <input
                  id="pub-director"
                  type="text"
                  value={director}
                  onChange={(e) => setDirector(e.target.value)}
                  className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs text-[#F4F4F5]"
                />
              </div>
              <div>
                <label htmlFor="pub-cast" className="block text-xs text-[#9A9AA2]">
                  Cast
                </label>
                <input
                  id="pub-cast"
                  type="text"
                  value={cast}
                  onChange={(e) => setCast(e.target.value)}
                  className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs text-[#F4F4F5]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="pub-trailer" className="block text-xs text-[#9A9AA2]">
                Trailer URL (optional HTTPS)
              </label>
              <input
                id="pub-trailer"
                type="url"
                placeholder="https://vimeo.com/..."
                value={trailerUrl}
                onChange={(e) => setTrailerUrl(e.target.value)}
                className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs text-[#F4F4F5] placeholder:text-[#6E6E77]"
              />
            </div>

            {/* Artwork Previews */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <div className="mb-1 flex items-center justify-between text-[11px] text-[#9A9AA2]">
                  <span>Poster Upload</span>
                  <span className="tabular-nums">3:4</span>
                </div>
                <button
                  type="button"
                  onClick={() => posterInputRef.current?.click()}
                  className="group relative aspect-[3/4] w-full overflow-hidden rounded-[3px] border border-dashed border-white/20 bg-[#0B0B0D]"
                >
                  <img
                    src={posterPreview}
                    alt="Film poster preview"
                    className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-65"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                    <ImageIcon className="h-4 w-4 text-white" />
                  </span>
                </button>
                <input
                  ref={posterInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      if (posterBlobRef.current) URL.revokeObjectURL(posterBlobRef.current);
                      const nextUrl = URL.createObjectURL(f);
                      posterBlobRef.current = nextUrl;
                      setPosterFile(f.name);
                      setPosterPreview(nextUrl);
                    }
                  }}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-[11px] text-[#9A9AA2]">
                  <span>Key Art Banner</span>
                  <span className="tabular-nums">16:9</span>
                </div>
                <button
                  type="button"
                  onClick={() => keyArtInputRef.current?.click()}
                  className="group relative aspect-[16/9] w-full overflow-hidden rounded-[3px] border border-dashed border-white/20 bg-[#0B0B0D]"
                >
                  <img
                    src={keyArtPreview}
                    alt="Key art banner preview"
                    className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-65"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                    <ImageIcon className="h-4 w-4 text-white" />
                  </span>
                </button>
                <input
                  ref={keyArtInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      if (keyArtBlobRef.current) URL.revokeObjectURL(keyArtBlobRef.current);
                      const nextUrl = URL.createObjectURL(f);
                      keyArtBlobRef.current = nextUrl;
                      setKeyArtFile(f.name);
                      setKeyArtPreview(nextUrl);
                    }
                  }}
                />

                {/* Video Master & Subtitles */}
                <div className="mt-3 space-y-2">
                  <button
                    type="button"
                    onClick={() => masterInputRef.current?.click()}
                    className="flex w-full items-center gap-2 rounded-[3px] border border-white/12 bg-[#0B0B0D] px-2.5 py-2 text-left text-[11px] hover:border-white/30"
                  >
                    <Film className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                    <span className="truncate text-[#F4F4F5]">
                      {masterFile || 'Select video master'}
                    </span>
                  </button>
                  <input
                    ref={masterInputRef}
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setMasterFile(f.name);
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => subInputRef.current?.click()}
                    className="flex w-full items-center gap-2 rounded-[3px] border border-white/12 bg-[#0B0B0D] px-2.5 py-2 text-left text-[11px] hover:border-white/30"
                  >
                    <FileText className="h-3.5 w-3.5 shrink-0 text-[#9A9AA2]" />
                    <span className="truncate text-[#C4C4CC]">
                      {subtitleFile || 'Attach subtitles (.srt)'}
                    </span>
                  </button>
                  <input
                    ref={subInputRef}
                    type="file"
                    accept=".srt,.vtt"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setSubtitleFile(f.name);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Column 2: Pricing & Wire Transfer Details */}
        <section className="space-y-5 rounded-[4px] border border-white/10 bg-[#121215] p-5 xl:col-span-4">
          <div className="border-b border-white/10 pb-3">
            <h2 className="text-xs font-semibold tracking-wider text-[#F4F4F5]">
              2. Pricing &amp; Wire Transfer Details
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[3px] border border-white/12 bg-[#0B0B0D] p-3">
              <label htmlFor="pub-rent-price" className="block text-[11px] text-[#9A9AA2]">
                Rental Price (TVOD · USD)
              </label>
              <input
                id="pub-rent-price"
                type="number"
                step="0.01"
                min="0.99"
                value={rentalPriceUsd}
                onChange={(e) => setRentalPriceUsd(e.target.value)}
                className="mt-1 w-full bg-transparent text-lg font-semibold tabular-nums text-[#F4F4F5] focus:outline-none"
              />
              <p className="mt-0.5 text-[11px] tabular-nums text-[#0284C7]">
                {formatTzs(rentalUsdNum)} · 48h access
              </p>
            </div>

            <div className="rounded-[3px] border border-white/12 bg-[#0B0B0D] p-3">
              <label htmlFor="pub-buy-price" className="block text-[11px] text-[#9A9AA2]">
                Buy Price (EST · USD)
              </label>
              <input
                id="pub-buy-price"
                type="number"
                step="0.01"
                min="1.99"
                value={buyPriceUsd}
                onChange={(e) => setBuyPriceUsd(e.target.value)}
                className="mt-1 w-full bg-transparent text-lg font-semibold tabular-nums text-[#F4F4F5] focus:outline-none"
              />
              <p className="mt-0.5 text-[11px] tabular-nums text-[#0284C7]">
                {formatTzs(buyUsdNum)} · Lifetime
              </p>
            </div>
          </div>

          {/* 70 / 30 Split Strip */}
          <div className="rounded-[3px] border border-[#E11D74]/35 bg-[#E11D74]/10 px-3.5 py-2.5 text-xs">
            <p className="font-medium text-[#F4F4F5]">
              Creator Share: <span className="tabular-nums">{CREATOR_REVENUE_SHARE_PCT}%</span>{' '}
              <span className="tabular-nums text-[#F9A8D4]">
                (${creatorSaleShareUsd.toFixed(2)} / {formatTzs(creatorSaleShareUsd)} per sale)
              </span>
              <span className="mx-2 text-white/25">·</span>
              <span className="text-[#C4C4CC]">Neliplay: {PLATFORM_FEE_PCT}%</span>
            </p>
          </div>

          {/* Direct Bank Wire Form */}
          <div className="space-y-3 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4F4F5]">
                <Landmark className="h-3.5 w-3.5 text-[#0284C7]" />
                Direct Bank Transfer / Wire
              </span>
              {wireSaved && (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#4ADE80]">
                  <Check className="h-3 w-3" /> Saved
                </span>
              )}
            </div>

            <div>
              <label htmlFor="wire-name" className="block text-[11px] text-[#9A9AA2]">
                Account Holder Name
              </label>
              <input
                id="wire-name"
                type="text"
                value={bankForm.accountHolder}
                onChange={(e) =>
                  setBankForm({ ...bankForm, accountHolder: e.target.value })
                }
                placeholder="e.g., KHAMIS JUMA PRODUCTIONS"
                className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs text-[#F4F4F5] placeholder:text-[#6E6E77]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="wire-bank" className="block text-[11px] text-[#9A9AA2]">
                  Bank Name
                </label>
                <input
                  id="wire-bank"
                  type="text"
                  value={bankForm.bankName}
                  onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })}
                  placeholder="CRDB BANK PLC"
                  className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs text-[#F4F4F5] placeholder:text-[#6E6E77]"
                />
              </div>
              <div>
                <label htmlFor="wire-country" className="block text-[11px] text-[#9A9AA2]">
                  Country
                </label>
                <input
                  id="wire-country"
                  type="text"
                  value={bankForm.bankCountry}
                  onChange={(e) =>
                    setBankForm({ ...bankForm, bankCountry: e.target.value })
                  }
                  className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs text-[#F4F4F5]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="wire-acct" className="block text-[11px] text-[#9A9AA2]">
                  Account Number / IBAN
                </label>
                <input
                  id="wire-acct"
                  type="text"
                  autoComplete="off"
                  value={bankForm.accountNumber}
                  onChange={(e) =>
                    setBankForm({ ...bankForm, accountNumber: e.target.value })
                  }
                  placeholder="0152 4892 73100"
                  className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs tabular-nums text-[#F4F4F5] placeholder:text-[#6E6E77]"
                />
              </div>
              <div>
                <label htmlFor="wire-swift" className="block text-[11px] text-[#9A9AA2]">
                  SWIFT / BIC Code
                </label>
                <input
                  id="wire-swift"
                  type="text"
                  value={bankForm.swiftCode}
                  onChange={(e) =>
                    setBankForm({
                      ...bankForm,
                      swiftCode: e.target.value.toUpperCase(),
                    })
                  }
                  placeholder="CORUTZTZ"
                  className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs uppercase tabular-nums text-[#F4F4F5] placeholder:text-[#6E6E77]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="wire-branch" className="block text-[11px] text-[#9A9AA2]">
                  Branch / Address
                </label>
                <input
                  id="wire-branch"
                  type="text"
                  value={bankForm.bankAddress}
                  onChange={(e) =>
                    setBankForm({ ...bankForm, bankAddress: e.target.value })
                  }
                  placeholder="Azikiwe Branch, Dar es Salaam"
                  className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs text-[#F4F4F5] placeholder:text-[#6E6E77]"
                />
              </div>
              <div>
                <label htmlFor="wire-curr" className="block text-[11px] text-[#9A9AA2]">
                  Currency
                </label>
                <select
                  id="wire-curr"
                  value={bankForm.currency}
                  onChange={(e) =>
                    setBankForm({
                      ...bankForm,
                      currency: e.target.value as WireTransferDetails['currency'],
                    })
                  }
                  className="mt-1 w-full rounded-[3px] border border-white/12 bg-[#0B0B0D] px-3 py-2 text-xs text-[#F4F4F5]"
                >
                  <option value="USD">USD</option>
                  <option value="TZS">TZS</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                </select>
              </div>
            </div>

            {wireFeedback && (
              <p
                className={`text-xs ${
                  wireFeedback.type === 'error' ? 'text-[#F87171]' : 'text-[#4ADE80]'
                }`}
              >
                {wireFeedback.text}
              </p>
            )}

            <button
              type="button"
              disabled={savingWire}
              onClick={() => void handleSaveBankClick()}
              className="btn-outline w-full rounded-[3px] px-4 py-2 text-xs font-semibold disabled:opacity-50"
            >
              {savingWire ? 'Saving Bank Details...' : 'Save Wire Transfer Details'}
            </button>
          </div>
        </section>

        {/* Column 3: Syndication & Broadcast Distribution */}
        <section className="flex flex-col rounded-[4px] border border-white/10 bg-[#121215] p-5 xl:col-span-4">
          <div className="border-b border-white/10 pb-3">
            <h2 className="text-xs font-semibold tracking-wider text-[#F4F4F5]">
              3. Syndication &amp; Broadcast Distribution
            </h2>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#9A9AA2]">
            Select partner networks to pitch and syndicate your film globally under the
            standard <span className="text-[#F4F4F5]">70 / 30 creator split</span>.
          </p>

          <div className="mt-4 flex-1 space-y-2.5">
            {SYNDICATION_PLATFORMS.map((platform) => {
              const checked = selectedPlatforms.includes(platform.id);
              return (
                <button
                  key={platform.id}
                  type="button"
                  onClick={() => togglePlatform(platform.id)}
                  className={`flex w-full items-start gap-3 rounded-[3px] border p-3.5 text-left transition-colors ${
                    checked
                      ? 'border-[#0284C7]/65 bg-[#0284C7]/10'
                      : 'border-white/10 bg-[#0B0B0D] hover:border-white/25'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border ${
                      checked
                        ? 'border-[#0284C7] bg-[#0284C7] text-white'
                        : 'border-white/30'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3 stroke-[3]" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F4F5]">
                        <Tv className="h-3.5 w-3.5 shrink-0 text-[#9A9AA2]" />
                        {platform.name}
                      </span>
                      <span className="text-[11px] text-[#6E6E77] shrink-0">
                        {platform.region}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-snug text-[#9A9AA2]">
                      {platform.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-[#6E6E77]">
            Selected partner networks receive review packages only after Neliplay verifies
            your rights clearances.
          </p>
        </section>
      </div>

      {/* Bottom Legal Clearances & Publish Bar */}
      <div className="flex flex-col gap-4 rounded-[4px] border border-white/10 bg-[#121215] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <label className="flex items-start gap-2.5 text-xs text-[#C4C4CC] sm:items-center">
            <input
              type="checkbox"
              checked={rightsConfirmed}
              onChange={(e) => setRightsConfirmed(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded-[2px] border-white/25 bg-[#0B0B0D] accent-[#E11D74] sm:mt-0"
            />
            <span>
              Legal Clearances: I own 100% distribution rights &amp; music clearances for
              this film.
            </span>
          </label>
          {feedback && (
            <p
              className={`text-xs ${
                feedback.type === 'error' ? 'text-[#F87171]' : 'text-[#4ADE80]'
              }`}
              role="status"
            >
              {feedback.text}
            </p>
          )}
        </div>

        <button
          type="button"
          disabled={savingFilm}
          onClick={() => void handlePublish('in_review')}
          className="btn-brand inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-[3px] px-6 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap disabled:opacity-50"
        >
          <Upload className="h-3.5 w-3.5" />
          {savingFilm ? 'Publishing...' : 'Publish & Start Syndication'}
        </button>
      </div>
    </div>
  );
}
