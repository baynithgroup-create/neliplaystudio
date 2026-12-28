import { useEffect, useState } from 'react';
import { Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import type { Film } from '../types/film';

interface TrailerModalProps {
  film: Film | null;
  onClose: () => void;
  onBuyOrRent: (film: Film) => void;
}

export function TrailerModal({ film, onClose, onBuyOrRent }: TrailerModalProps) {
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    if (!film) return;
    setPlaying(true);
    setProgress(12);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [film, onClose]);

  useEffect(() => {
    if (!film || !playing) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.6));
    }, 180);
    return () => window.clearInterval(timer);
  }, [film, playing]);

  if (!film) return null;

  const visualSrc = film.heroUrl ?? film.posterUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050506]/88 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trailer-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-sm border border-[#F2EFE9]/14 bg-[#101013] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#F2EFE9]/10 px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            <h2
              id="trailer-modal-title"
              className="font-display truncate text-xl font-medium text-[#F2EFE9]"
            >
              {film.title}
            </h2>
            <p className="text-xs text-[#9A968D]">
              Official Trailer · {film.trailerDuration} · {film.aspectRatio}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trailer modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#F2EFE9]/15 text-[#F2EFE9]/80 transition-colors hover:border-[#F2EFE9]/35 hover:text-[#F2EFE9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Simulated cinema screen */}
        <div className="relative aspect-video w-full overflow-hidden bg-[#050506]">
          {visualSrc ? (
            <img
              src={visualSrc}
              alt={`${film.title} trailer preview frame`}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover transition-transform duration-700 ${
                playing ? 'animate-ken-burns' : ''
              }`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(200,164,93,0.18),#070709_70%)] p-8 text-center">
              <div>
                <p className="text-xs tracking-wide text-[#C8A45D]">
                  {film.catalogNumber} · Preview Screening
                </p>
                <p className="font-display mt-2 text-4xl text-[#F2EFE9] sm:text-5xl">
                  {film.title}
                </p>
                <p className="mt-2 text-sm text-[#9A968D]">
                  Directed by {film.director}
                </p>
              </div>
            </div>
          )}

          {/* Scrim */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506]/90 via-transparent to-[#050506]/30"
            aria-hidden="true"
          />

          {/* Center play button when paused */}
          {!playing && (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Resume trailer preview"
              className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#F2EFE9]/35 bg-[#0A0A0B]/70 text-[#F2EFE9] transition-transform hover:scale-105"
            >
              <Play className="ml-0.5 h-6 w-6 fill-current" />
            </button>
          )}

          {/* Bottom player controls */}
          <div className="absolute right-0 bottom-0 left-0 px-5 pb-4 sm:px-6">
            <div className="mb-3 flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={100}
                step={0.5}
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                aria-label="Trailer timeline scrubber"
                className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-[#F2EFE9]/25 accent-[#C8A45D]"
              />
            </div>
            <div className="flex items-center justify-between text-xs text-[#F2EFE9]/85">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause trailer' : 'Play trailer'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#F2EFE9]/10 hover:bg-[#F2EFE9]/20"
                >
                  {playing ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Unmute preview' : 'Mute preview'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#F2EFE9]/10 hover:bg-[#F2EFE9]/20"
                >
                  {muted ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                </button>
                <span className="tabular-nums text-[#F2EFE9]/75">
                  Preview Reel · {film.trailerDuration}
                </span>
              </div>
              <span className="hidden text-[#9A968D] sm:inline">
                4K Master Preview (UI Placeholder)
              </span>
            </div>
          </div>
        </div>

        {/* Credits & action bar */}
        <div className="flex flex-col gap-5 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="max-w-xl">
            <p className="text-sm leading-relaxed text-[#F2EFE9]/85">{film.synopsis}</p>
            <p className="mt-2.5 text-xs text-[#9A968D]">
              Directed by {film.director} · {film.year} · {film.runtimeMinutes} min ·{' '}
              {film.genres.join(', ')}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBuyOrRent(film);
              }}
              className="rounded-sm bg-[#C8A45D] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#0A0A0B] whitespace-nowrap transition-colors hover:bg-[#D8B773]"
            >
              Buy / Rent from ${film.rentalPrice.toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
