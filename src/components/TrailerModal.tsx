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
  const [progress, setProgress] = useState(12);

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trailer-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-[3px] border border-white/14 bg-[#121215]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="min-w-0">
            <h2
              id="trailer-modal-title"
              className="truncate text-base font-semibold text-[#F4F4F5]"
            >
              {film.title}
            </h2>
            <p className="text-xs text-[#9A9AA2]">
              Trailer · {film.trailerDuration} · {film.aspectRatio}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trailer modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-white/15 text-[#F4F4F5] hover:border-white/35"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative aspect-video w-full overflow-hidden bg-black">
          {visualSrc ? (
            <img
              src={visualSrc}
              alt={`${film.title} preview frame`}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover ${playing ? 'animate-ken-burns' : ''}`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#151518] p-8 text-center">
              <div>
                <p className="font-display text-4xl text-[#F4F4F5]">{film.title}</p>
                <p className="mt-2 text-sm text-[#9A9AA2]">{film.director}</p>
              </div>
            </div>
          )}

          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 to-transparent"
            aria-hidden="true"
          />

          <div className="absolute right-0 bottom-0 left-0 px-5 pb-4">
            <input
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              aria-label="Trailer timeline"
              className="mb-3 h-1 w-full cursor-pointer appearance-none rounded-full bg-white/25 accent-[#E11D74]"
            />
            <div className="flex items-center justify-between text-xs text-white/85">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause' : 'Play'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] bg-white/12 hover:bg-white/22"
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />}
                </button>
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Unmute' : 'Mute'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] bg-white/12 hover:bg-white/22"
                >
                  {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                </button>
                <span className="tabular-nums">{film.trailerDuration}</span>
              </div>
              <span className="hidden text-white/60 sm:inline">Preview (UI Placeholder)</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="text-sm leading-relaxed text-[#C4C4CC]">{film.synopsis}</p>
            <p className="mt-1.5 text-xs text-[#9A9AA2]">
              {film.director} · {film.year} · {film.runtimeMinutes} min
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBuyOrRent(film);
            }}
            className="btn-brand shrink-0 rounded-[3px] px-5 py-2.5 text-xs font-semibold whitespace-nowrap"
          >
            Buy / Rent from ${film.rentalPrice.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}
