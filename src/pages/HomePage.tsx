import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import {
  BRAND_ASSETS,
  LICENSED_FILMS,
  ORIGINAL_FILMS,
  REGISTERED_ENTITY,
  STUDIO_PILLARS,
  formatTzs,
} from '../data/films';
import type { Film, RoutePath } from '../types/film';
import { PosterArtwork } from '../components/PosterArtwork';

interface HomePageProps {
  onWatchTrailer: (film: Film) => void;
  onBuyOrRent: (film: Film) => void;
  onNavigate: (route: RoutePath) => void;
}

const GENRE_FILTERS = ['All', 'Drama', 'Thriller', 'Documentary', 'Sci-Fi Drama'] as const;
type GenreFilter = (typeof GENRE_FILTERS)[number];

const HERO_SLIDES: Film[] = ORIGINAL_FILMS.slice(0, 4);

export function HomePage({ onWatchTrailer, onBuyOrRent, onNavigate }: HomePageProps) {
  const [activeGenre, setActiveGenre] = useState<GenreFilter>('All');
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeSlide = HERO_SLIDES[activeSlideIndex] ?? HERO_SLIDES[0];

  useEffect(() => {
    if (isSliderPaused) return;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [isSliderPaused]);

  const goPrevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const filteredOriginals = useMemo(() => {
    if (activeGenre === 'All') return ORIGINAL_FILMS;
    return ORIGINAL_FILMS.filter((film) =>
      film.genres.some((genre) => {
        if (activeGenre === 'Drama') return genre.includes('Drama');
        return genre.toLowerCase().includes(activeGenre.toLowerCase());
      })
    );
  }, [activeGenre]);

  return (
    <div className="bg-[#0B0B0D] text-[#F4F4F5]">
      {/* 1. Netflix-Style Widescreen Hero Slider with Metadata Low Inside the Banner */}
      <section
        aria-label="Featured films carousel"
        onMouseEnter={() => setIsSliderPaused(true)}
        onMouseLeave={() => setIsSliderPaused(false)}
        className="relative flex h-[64vh] min-h-[460px] w-full items-end overflow-hidden bg-[#0B0B0D] sm:h-[70vh] sm:min-h-[520px] lg:h-[76vh] lg:max-h-[700px]"
      >
        {/* Crossfading Slide Artwork */}
        {HERO_SLIDES.map((slide, index) => {
          const isCurrent = index === activeSlideIndex;
          const imgSrc = slide.heroUrl ?? slide.posterUrl;
          const hasFailed = failedImages[slide.id];
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isCurrent ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              {imgSrc && !hasFailed ? (
                <img
                  src={imgSrc}
                  alt={`${slide.title} cinema still`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                  }
                  className="h-full w-full object-cover object-[center_30%]"
                />
              ) : (
                <div className="h-full w-full bg-[#151518]" />
              )}
            </div>
          );
        })}

        {/* Natural bottom-weighted Netflix scrim: upper artwork stays clean and open */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/42 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/78 via-[#0B0B0D]/24 to-transparent"
          aria-hidden="true"
        />

        {/* Lower-left Movie Details + Bottom-right Slide Controls */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col gap-6 px-5 pb-9 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-12 lg:px-10 lg:pb-14">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wider text-[#E5B869] uppercase">
              Original Film
              {activeSlide.festivalSelection && (
                <>
                  <span className="mx-2 text-white/35">·</span>
                  <span className="text-white/80 normal-case tracking-normal">
                    {activeSlide.festivalSelection}
                  </span>
                </>
              )}
            </p>

            <h1 className="font-display mt-2 text-[clamp(2.4rem,4.8vw,3.9rem)] font-medium leading-[1.0] tracking-tight text-white">
              {activeSlide.title}
            </h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/80 sm:text-sm">
              <span className="font-medium text-white">{activeSlide.director}</span>
              <span className="text-white/35">·</span>
              <span className="tabular-nums">{activeSlide.year}</span>
              <span className="text-white/35">·</span>
              <span className="tabular-nums">{activeSlide.runtimeMinutes} min</span>
              <span className="text-white/35">·</span>
              <span>{activeSlide.genres.join(', ')}</span>
            </div>

            <p className="mt-3 line-clamp-2 max-w-lg text-sm leading-relaxed text-white/82 sm:text-[15px]">
              {activeSlide.synopsis}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onWatchTrailer(activeSlide)}
                className="btn-light inline-flex min-h-[42px] items-center gap-2 rounded-[3px] px-5 py-2 text-sm font-semibold whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch Trailer
              </button>

              <button
                type="button"
                onClick={() => onBuyOrRent(activeSlide)}
                className="btn-brand inline-flex min-h-[42px] items-center gap-2 rounded-[3px] px-5 py-2 text-sm font-semibold whitespace-nowrap"
              >
                Buy / Rent
                <span className="tabular-nums font-normal opacity-90">
                  ${activeSlide.rentalPrice.toFixed(2)} / {formatTzs(activeSlide.rentalPrice)}
                </span>
              </button>
            </div>
          </div>

          {/* Slider Arrows & Progress Bars */}
          <div className="flex shrink-0 items-center gap-4">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose featured slide">
              {HERO_SLIDES.map((slide, index) => {
                const active = index === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show ${slide.title}`}
                    onClick={() => setActiveSlideIndex(index)}
                    className={`h-[3px] rounded-full transition-all duration-300 ${
                      active ? 'w-8 bg-white' : 'w-4 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrevSlide}
                aria-label="Previous featured film"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-white/25 bg-black/35 text-white transition-colors hover:border-white/60 hover:bg-black/60"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNextSlide}
                aria-label="Next featured film"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-white/25 bg-black/35 text-white transition-colors hover:border-white/60 hover:bg-black/60"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Original Films */}
      <section
        id="originals"
        className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20"
      >
        <div className="flex flex-col gap-5 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-medium text-[#F4F4F5] sm:text-[34px]">
              Original Films
            </h2>
            <p className="mt-1 text-sm text-[#9A9AA2]">
              Produced and released directly on Neliplay Originals.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter original films by genre"
            className="flex flex-wrap items-center gap-1"
          >
            {GENRE_FILTERS.map((genre) => {
              const active = activeGenre === genre;
              return (
                <button
                  key={genre}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGenre(genre)}
                  className={`rounded-[3px] px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#F4F4F5] text-[#0B0B0D]'
                      : 'text-[#9A9AA2] hover:text-[#F4F4F5]'
                  }`}
                >
                  {genre}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {filteredOriginals.map((film) => (
            <article key={film.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onWatchTrailer(film)}
                aria-label={`Watch trailer for ${film.title}`}
                className="block w-full overflow-hidden rounded-[2px] border border-white/8 text-left transition-colors group-hover:border-white/25"
              >
                <PosterArtwork film={film} />
              </button>

              <div className="mt-3.5 flex flex-1 flex-col">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-semibold text-[#F4F4F5]">
                    {film.title}
                  </h3>
                  <span className="text-right text-sm font-medium tabular-nums text-[#F4F4F5] shrink-0">
                    ${film.buyPrice.toFixed(2)}
                    <span className="block text-[10px] font-normal text-[#9A9AA2]">
                      {formatTzs(film.buyPrice)}
                    </span>
                  </span>
                </div>

                <p className="mt-1 text-xs text-[#9A9AA2]">
                  {film.director}
                  <span className="mx-1.5 text-white/25">·</span>
                  {film.genres[0]}
                  <span className="mx-1.5 text-white/25">·</span>
                  <span className="tabular-nums">{film.runtimeMinutes} min</span>
                  <span className="mx-1.5 text-white/25">·</span>
                  <span className="tabular-nums">{film.year}</span>
                </p>

                <div className="mt-3 flex items-center gap-4 border-t border-white/8 pt-3 text-xs">
                  <button
                    type="button"
                    onClick={() => onWatchTrailer(film)}
                    className="inline-flex items-center gap-1.5 font-medium text-[#C4C4CC] hover:text-[#F4F4F5]"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    Trailer
                  </button>
                  <button
                    type="button"
                    onClick={() => onBuyOrRent(film)}
                    className="ml-auto font-medium text-[#F4F4F5] underline underline-offset-4 hover:text-[#E11D74]"
                  >
                    Buy / Rent
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. 3-Step Distribution Overview & Partner Marquee */}
      <section className="border-y border-white/10 bg-[#101014]">
        <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#E5B869] uppercase">
                How Distribution Works
              </p>
              <h2 className="font-display mt-2 text-3xl font-medium text-[#F4F4F5] sm:text-4xl">
                From finished master to global screens in three steps.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#9A9AA2]">
              Creators retain 70% net revenue across direct TVOD rentals, digital
              ownership, and approved partner syndication windows.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Submit via URL',
                description:
                  'Sign in with Google, enter your synopsis and dual USD/TZS pricing, and attach artwork metadata plus a secure screener or master URL.',
              },
              {
                step: '02',
                title: 'QC & Licensing',
                description:
                  'Our team reviews video specs, subtitle sync, audio loudness, and distribution rights clearances before clearing your film for release.',
              },
              {
                step: '03',
                title: 'Global & Partner Delivery',
                description:
                  'Publish on Neliplay TVOD worldwide and package approved titles for East African and international broadcast or streaming partners.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="glass-card rounded-[4px] border border-white/10 p-6 transition-colors hover:border-[#E5B869]/35"
              >
                <span className="font-display text-2xl font-medium tabular-nums text-[#E5B869]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-[#F4F4F5]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9A9AA2]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Smooth Horizontal Scrolling Partner Marquee */}
          <div className="mt-12 border-t border-white/10 pt-8">
            <div className="marquee-wrapper relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-16 bg-gradient-to-r from-[#101014] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-16 bg-gradient-to-l from-[#101014] to-transparent"
              />

              <div className="animate-marquee items-center gap-4">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex shrink-0 items-center gap-4 pr-4">
                    {[
                      { name: 'Azam TV', region: 'East Africa' },
                      { name: 'Amazon Prime Video', region: 'Global TVOD' },
                      { name: 'DStv / Maisha Magic', region: 'Cable & OTT' },
                      { name: 'Zuku TV', region: 'Regional Channels' },
                      { name: 'YouTube Movies', region: 'Worldwide Rentals' },
                      { name: 'Neliplay TVOD', region: 'Direct Storefront' },
                    ].map((partner) => (
                      <div
                        key={`${dup}-${partner.name}`}
                        className="flex shrink-0 items-center gap-3 rounded-[3px] border border-white/10 bg-[#0B0B0D]/80 px-5 py-3"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E5B869]" />
                        <span className="text-sm font-semibold whitespace-nowrap text-[#F4F4F5]">
                          {partner.name}
                        </span>
                        <span className="text-[11px] whitespace-nowrap text-[#6E6E77]">
                          {partner.region}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 text-center text-[11px] text-[#6E6E77]">
              Partner placement is subject to editorial review, technical quality checks,
              and territorial rights clearance. Listing does not guarantee acquisition.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Licensed Indie Collection */}
      <section
        id="licensed"
        className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20"
      >
        <div className="flex flex-col gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-medium text-[#F4F4F5] sm:text-[34px]">
              Licensed Indie Collection
            </h2>
            <p className="mt-1 text-sm text-[#9A9AA2]">
              Published under direct agreements with independent filmmakers and studios.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/studio')}
            className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#F4F4F5] hover:text-[#E5B869] sm:self-auto"
          >
            Submit a film
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {LICENSED_FILMS.map((film) => (
            <article
              key={film.id}
              className="glass-card group flex flex-col gap-5 rounded-[3px] border border-white/10 p-4 transition-colors hover:border-white/22 sm:flex-row sm:items-stretch sm:p-5"
            >
              <button
                type="button"
                onClick={() => onWatchTrailer(film)}
                aria-label={`Preview ${film.title}`}
                className="w-full shrink-0 overflow-hidden rounded-[2px] border border-white/8 sm:w-40"
              >
                <PosterArtwork film={film} />
              </button>

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <p className="text-xs text-[#9A9AA2]">
                    {film.country} · <span className="tabular-nums">{film.year}</span>
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#F4F4F5]">
                    {film.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#9A9AA2]">
                    {film.director} · {film.genres.join(', ')} ·{' '}
                    <span className="tabular-nums">{film.runtimeMinutes} min</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#C4C4CC]">
                    {film.synopsis}
                  </p>
                </div>

                <div className="mt-4 border-t border-white/8 pt-3">
                  <p className="text-[11px] text-[#6E6E77]">{film.licenseNote}</p>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => onWatchTrailer(film)}
                      className="inline-flex items-center gap-1.5 font-medium text-[#C4C4CC] hover:text-[#F4F4F5]"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      Trailer
                    </button>
                    <button
                      type="button"
                      onClick={() => onBuyOrRent(film)}
                      className="font-medium tabular-nums text-[#E5B869] underline underline-offset-4 hover:text-[#F4F4F5]"
                    >
                      Rent ${film.rentalPrice.toFixed(2)} ({formatTzs(film.rentalPrice)}) /
                      Own ${film.buyPrice.toFixed(2)}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4b. Creator CTA Banner */}
      <section className="border-y border-white/10 bg-[#121215]">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-6 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#E5B869] uppercase">
              For Filmmakers &amp; Independent Studios
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium text-[#F4F4F5] sm:text-4xl">
              Publish your film directly and get paid by wire transfer.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9A9AA2]">
              Continue with Google to access your Creator Studio dashboard, manage your
              films, set dual USD/TZS pricing, and save your CRDB or international bank
              wire transfer details for 70/30 royalty payouts.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/studio')}
              className="btn-gold inline-flex min-h-[44px] items-center gap-2 rounded-[3px] px-6 py-2.5 text-sm font-semibold whitespace-nowrap"
            >
              Open Creator Studio
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/pricing')}
              className="btn-outline inline-flex min-h-[44px] items-center rounded-[3px] px-5 py-2.5 text-sm font-medium whitespace-nowrap"
            >
              View Pricing
            </button>
          </div>
        </div>
      </section>

      {/* 5. About & Official Registration */}
      <section className="border-t border-white/10 bg-[#0B0B0D]">
        <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-12 w-40 overflow-hidden">
                <img
                  src={BRAND_ASSETS.wordmarkUrl}
                  alt="NeliPlay Originals"
                  className="h-full w-full scale-[1.1] object-contain object-left"
                />
              </div>
              <h2 className="font-display mt-4 text-3xl font-medium text-[#F4F4F5]">
                Registered film production &amp; direct distribution.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9A9AA2]">
                Operated by{' '}
                <span className="font-medium text-[#F4F4F5]">
                  {REGISTERED_ENTITY.legalName}
                </span>{' '}
                (BRELA Reg. No. {REGISTERED_ENTITY.registrationNumber},{' '}
                {REGISTERED_ENTITY.country}). Every film is an original work or directly
                licensed from its verified copyright holder.
              </p>

              <dl className="mt-6 space-y-2 border-t border-white/10 pt-5 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6E6E77]">Registered Name</dt>
                  <dd className="font-medium text-[#F4F4F5]">
                    {REGISTERED_ENTITY.legalName}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6E6E77]">Registration No.</dt>
                  <dd className="tabular-nums text-[#F4F4F5]">
                    {REGISTERED_ENTITY.registrationNumber}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6E6E77]">Registration Date</dt>
                  <dd className="text-[#F4F4F5]">{REGISTERED_ENTITY.registrationDate}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6E6E77]">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${REGISTERED_ENTITY.email}`}
                      className="text-[#F4F4F5] underline underline-offset-4 hover:text-[#E11D74]"
                    >
                      {REGISTERED_ENTITY.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-7 lg:pl-8">
              {STUDIO_PILLARS.map((pillar) => (
                <div key={pillar.index} className="border-t border-white/12 pt-5">
                  <p className="text-xs tabular-nums text-[#6E6E77]">{pillar.index}</p>
                  <h3 className="mt-2 text-base font-semibold text-[#F4F4F5]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9A9AA2]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
