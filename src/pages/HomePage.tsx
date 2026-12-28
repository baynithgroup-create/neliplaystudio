import { useMemo, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import {
  FLAGSHIP_FILM,
  LICENSED_FILMS,
  ORIGINAL_FILMS,
  STUDIO_PILLARS,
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

export function HomePage({ onWatchTrailer, onBuyOrRent, onNavigate }: HomePageProps) {
  const [activeGenre, setActiveGenre] = useState<GenreFilter>('All');
  const [heroImageError, setHeroImageError] = useState(false);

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
    <div className="bg-[#0A0A0B] text-[#F2EFE9]">
      {/* 1. Flagship Hero Section */}
      <section className="relative flex min-h-[82vh] w-full items-end overflow-hidden pt-20 pb-16 lg:min-h-[88vh] lg:pb-24">
        {/* Background Still */}
        <div className="absolute inset-0 bg-[#0A0A0B]">
          {FLAGSHIP_FILM.heroUrl && !heroImageError ? (
            <img
              src={FLAGSHIP_FILM.heroUrl}
              alt={`${FLAGSHIP_FILM.title} widescreen cinema frame`}
              referrerPolicy="no-referrer"
              onError={() => setHeroImageError(true)}
              className="h-full w-full object-cover object-center opacity-78"
            />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(circle_at_35%_40%,rgba(200,164,93,0.16),#0A0A0B_70%)]" />
          )}
          {/* Measured contrast scrims */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/45 to-[#0A0A0B]/30"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/88 via-[#0A0A0B]/40 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Hero Foreground */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#C8A45D]">
              Flagship Original Release · {FLAGSHIP_FILM.festivalSelection}
            </p>

            <h1 className="font-display mt-4 text-[clamp(3rem,6.4vw,5.25rem)] font-medium leading-[0.98] tracking-tight text-[#F2EFE9]">
              {FLAGSHIP_FILM.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#F2EFE9]/80">
              <span>Directed by {FLAGSHIP_FILM.director}</span>
              <span aria-hidden="true" className="text-[#9A968D]">·</span>
              <span className="tabular-nums">{FLAGSHIP_FILM.year}</span>
              <span aria-hidden="true" className="text-[#9A968D]">·</span>
              <span className="tabular-nums">{FLAGSHIP_FILM.runtimeMinutes} min</span>
              <span aria-hidden="true" className="text-[#9A968D]">·</span>
              <span>{FLAGSHIP_FILM.genres.join(' / ')}</span>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F2EFE9]/82">
              {FLAGSHIP_FILM.synopsis}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onWatchTrailer(FLAGSHIP_FILM)}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-sm bg-[#F2EFE9] px-6 py-2.5 text-sm font-semibold text-[#0A0A0B] whitespace-nowrap transition-colors duration-200 hover:bg-white"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch Trailer
              </button>

              <button
                type="button"
                onClick={() => onBuyOrRent(FLAGSHIP_FILM)}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-sm border border-[#C8A45D]/70 bg-[#0A0A0B]/60 px-6 py-2.5 text-sm font-semibold text-[#F2EFE9] whitespace-nowrap backdrop-blur-sm transition-colors duration-200 hover:border-[#C8A45D] hover:bg-[#C8A45D]/15"
              >
                Buy / Rent
                <span className="tabular-nums text-[#C8A45D]">
                  From ${FLAGSHIP_FILM.rentalPrice.toFixed(2)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Original Films (6-card grid) */}
      <section
        id="originals"
        className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24"
      >
        <div className="flex flex-col gap-6 border-b border-[#F2EFE9]/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#C8A45D]">
              Studio Productions
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[#F2EFE9] sm:text-4xl">
              Featured Original Films
            </h2>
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
                  className={`rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#F2EFE9]/12 text-[#F2EFE9]'
                      : 'text-[#9A968D] hover:text-[#F2EFE9]'
                  }`}
                >
                  {genre}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filteredOriginals.map((film) => (
            <article
              key={film.id}
              className="group flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => onWatchTrailer(film)}
                className="relative block w-full overflow-hidden rounded-sm border border-[#F2EFE9]/10 text-left"
                aria-label={`Watch trailer for ${film.title}`}
              >
                <PosterArtwork film={film} />
              </button>

              <div className="mt-4 flex flex-1 flex-col">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-medium leading-tight text-[#F2EFE9]">
                    {film.title}
                  </h3>
                  <span className="text-sm font-semibold tabular-nums text-[#C8A45D] shrink-0">
                    ${film.buyPrice.toFixed(2)}
                  </span>
                </div>

                <p className="mt-1.5 text-xs text-[#9A968D]">
                  {film.genres.join(', ')}
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span className="tabular-nums">{film.runtimeMinutes} min</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span className="tabular-nums">{film.year}</span>
                </p>

                <p className="mt-1 text-xs text-[#F2EFE9]/65">
                  Directed by {film.director}
                </p>

                <div className="mt-4 flex items-center gap-4 border-t border-[#F2EFE9]/8 pt-3.5">
                  <button
                    type="button"
                    onClick={() => onWatchTrailer(film)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F2EFE9]/85 transition-colors hover:text-[#F2EFE9]"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    Trailer
                  </button>
                  <button
                    type="button"
                    onClick={() => onBuyOrRent(film)}
                    className="ml-auto text-xs font-semibold text-[#C8A45D] transition-colors hover:text-[#D8B773]"
                  >
                    Buy / Rent
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Licensed Indie Collection */}
      <section
        id="licensed"
        className="border-t border-[#F2EFE9]/8 bg-[#0E0E11]"
      >
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="flex flex-col gap-4 border-b border-[#F2EFE9]/10 pb-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#C8A45D]">
                Curated Acquisitions
              </p>
              <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[#F2EFE9] sm:text-4xl">
                Licensed Indie Collection
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9A968D]">
                Independent feature films presented under direct, signed distribution
                agreements with international filmmakers and copyright holders.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/pricing')}
              className="inline-flex items-center gap-2 self-start text-sm font-medium text-[#F2EFE9] whitespace-nowrap transition-colors hover:text-[#C8A45D] md:self-auto"
            >
              View Licensing & Pricing
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {LICENSED_FILMS.map((film) => (
              <article
                key={film.id}
                className="group glass-panel flex flex-col gap-5 rounded-sm p-4 transition-colors duration-200 hover:border-[#F2EFE9]/20 sm:flex-row sm:items-stretch sm:p-5"
              >
                <button
                  type="button"
                  onClick={() => onWatchTrailer(film)}
                  aria-label={`Preview ${film.title}`}
                  className="w-full shrink-0 overflow-hidden rounded-sm border border-[#F2EFE9]/10 sm:w-44"
                >
                  <PosterArtwork film={film} />
                </button>

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#C8A45D]">{film.country} · {film.year}</p>
                    <h3 className="font-display mt-1.5 text-2xl font-medium text-[#F2EFE9]">
                      {film.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#9A968D]">
                      Dir. {film.director} · {film.genres.join(', ')} ·{' '}
                      <span className="tabular-nums">{film.runtimeMinutes} min</span>
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#F2EFE9]/78">
                      {film.synopsis}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#F2EFE9]/10 pt-3.5">
                    <p className="text-[11px] text-[#9A968D]">{film.licenseNote}</p>
                    <div className="mt-3 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onWatchTrailer(film)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F2EFE9]/85 hover:text-[#F2EFE9]"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        Watch Trailer
                      </button>
                      <button
                        type="button"
                        onClick={() => onBuyOrRent(film)}
                        className="text-xs font-semibold tabular-nums text-[#C8A45D] hover:text-[#D8B773]"
                      >
                        Rent ${film.rentalPrice.toFixed(2)} / Own ${film.buyPrice.toFixed(2)}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About Our Studio & Direct Ownership */}
      <section
        id="about"
        className="border-t border-[#F2EFE9]/8 bg-[#0A0A0B]"
      >
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-wide text-[#C8A45D]">
                About Our Studio & Direct Ownership
              </p>
              <h2 className="font-display mt-3 text-3xl font-medium leading-[1.08] tracking-tight text-[#F2EFE9] sm:text-5xl">
                Every film is original or licensed straight from its maker.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="max-w-xl text-base leading-relaxed text-[#9A968D] lg:ml-auto">
                Marlow Pictures produces independent narrative and documentary cinema
                and operates a direct digital storefront free from algorithmic feeds.
                Every title in our catalog carries clear chain-of-title ownership or a
                signed license directly from the copyright holder—ensuring your purchase
                honestly supports working filmmakers worldwide.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[#F2EFE9]/10 bg-[#F2EFE9]/10 md:grid-cols-3">
            {STUDIO_PILLARS.map((pillar) => (
              <div key={pillar.index} className="bg-[#101013] p-8">
                <p className="text-xs font-medium tabular-nums text-[#C8A45D]">
                  {pillar.index}.
                </p>
                <h3 className="font-display mt-4 text-2xl font-medium text-[#F2EFE9]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9A968D]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
