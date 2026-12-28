import { useState } from 'react';
import type { ArtworkVariant, Film } from '../types/film';

interface PosterArtworkProps {
  film: Film;
  className?: string;
}

const ARCHIVAL_DESIGNS: Record<
  ArtworkVariant,
  {
    bg: string;
    stroke: string;
    svg: React.ReactNode;
  }
> = {
  winter_meridian: {
    bg: '#14151A',
    stroke: '#D4D4D8',
    svg: (
      <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="150" cy="150" r="72" fill="none" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" />
        <circle cx="150" cy="150" r="46" fill="none" stroke="#E11D74" strokeOpacity="0.5" strokeWidth="1" />
        <line x1="150" y1="42" x2="150" y2="258" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1" />
        <line x1="36" y1="258" x2="264" y2="258" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="1" />
      </svg>
    ),
  },
  paper_orchards: {
    bg: '#1B1716',
    stroke: '#E7D8C9',
    svg: (
      <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect x="48" y="64" width="204" height="196" fill="none" stroke="#E7D8C9" strokeOpacity="0.22" strokeWidth="1" />
        <circle cx="176" cy="138" r="42" fill="#D97706" fillOpacity="0.16" />
        <path d="M68 260 C116 196, 178 214, 234 150" fill="none" stroke="#E7D8C9" strokeOpacity="0.45" strokeWidth="1" />
      </svg>
    ),
  },
  ferrymans_daughter: {
    bg: '#11161A',
    stroke: '#CBD5E1',
    svg: (
      <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <line x1="36" y1="178" x2="264" y2="178" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M64 178 L150 96 L236 178" fill="none" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" />
        <line x1="78" y1="200" x2="222" y2="200" stroke="#CBD5E1" strokeOpacity="0.2" strokeWidth="1" />
        <line x1="104" y1="222" x2="196" y2="222" stroke="#CBD5E1" strokeOpacity="0.14" strokeWidth="1" />
      </svg>
    ),
  },
  salt_tungsten: {
    bg: '#191513',
    stroke: '#FDE68A',
    svg: (
      <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <polygon points="150,58 242,254 58,254" fill="#F59E0B" fillOpacity="0.08" stroke="#F59E0B" strokeOpacity="0.3" strokeWidth="1" />
        <circle cx="150" cy="116" r="14" fill="none" stroke="#FDE68A" strokeOpacity="0.4" strokeWidth="1" />
      </svg>
    ),
  },
  blue_hour_transit: {
    bg: '#12151C',
    stroke: '#BFDBFE',
    svg: (
      <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect x="66" y="74" width="42" height="162" fill="none" stroke="#93C5FD" strokeOpacity="0.24" strokeWidth="1" />
        <rect x="129" y="74" width="42" height="162" fill="#3B82F6" fillOpacity="0.08" stroke="#93C5FD" strokeOpacity="0.38" strokeWidth="1" />
        <rect x="192" y="74" width="42" height="162" fill="none" stroke="#93C5FD" strokeOpacity="0.24" strokeWidth="1" />
        <line x1="32" y1="258" x2="268" y2="258" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1" />
      </svg>
    ),
  },
};

export function PosterArtwork({ film, className = '' }: PosterArtworkProps) {
  const [imageError, setImageError] = useState(false);

  if (film.posterUrl && !imageError) {
    return (
      <div className={`relative aspect-[3/4] w-full overflow-hidden bg-[#151518] ${className}`}>
        <img
          src={film.posterUrl}
          alt={`${film.title} poster`}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
      </div>
    );
  }

  const variant: ArtworkVariant = film.artworkVariant ?? 'winter_meridian';
  const design = ARCHIVAL_DESIGNS[variant];

  return (
    <div
      className={`relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden p-5 ${className}`}
      style={{ backgroundColor: design.bg }}
    >
      {design.svg}

      <div className="relative z-10 flex items-center justify-between text-[11px] text-white/55">
        <span className="tabular-nums">{film.catalogNumber}</span>
        <span>{film.year}</span>
      </div>

      <div className="relative z-10 mt-auto border-t border-white/12 pt-3">
        <p className="font-display text-2xl font-medium leading-[1.05] text-[#F4F4F5]">
          {film.title}
        </p>
        <p className="mt-1 text-[11px] text-white/60">
          {film.director}
        </p>
      </div>
    </div>
  );
}
