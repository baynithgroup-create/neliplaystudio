import { useState } from 'react';
import type { ArtworkVariant, Film } from '../types/film';

interface PosterArtworkProps {
  film: Film;
  className?: string;
}

const ARCHIVAL_DESIGNS: Record<
  ArtworkVariant,
  {
    bgStyle: string;
    accent: string;
    svg: React.ReactNode;
  }
> = {
  winter_meridian: {
    bgStyle:
      'radial-gradient(circle at 50% 34%, rgba(200, 164, 93, 0.24) 0%, rgba(28, 34, 46, 0.92) 48%, #090a0d 100%)',
    accent: '#C8A45D',
    svg: (
      <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="wm-line" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C8A45D" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#C8A45D" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <circle cx="150" cy="148" r="76" fill="none" stroke="#F2EFE9" strokeOpacity="0.16" strokeWidth="0.8" />
        <circle cx="150" cy="148" r="52" fill="none" stroke="#C8A45D" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="150" cy="148" r="4" fill="#C8A45D" />
        <line x1="150" y1="36" x2="150" y2="270" stroke="url(#wm-line)" strokeWidth="0.8" />
        <path d="M24 268 Q150 236 276 268 L276 400 L24 400 Z" fill="#07080B" fillOpacity="0.72" />
        <line x1="28" y1="268" x2="272" y2="268" stroke="#F2EFE9" strokeOpacity="0.2" strokeWidth="0.75" />
        <ellipse cx="150" cy="148" rx="108" ry="22" fill="none" stroke="#F2EFE9" strokeOpacity="0.12" strokeWidth="0.75" transform="rotate(-14 150 148)" />
      </svg>
    ),
  },
  paper_orchards: {
    bgStyle:
      'radial-gradient(circle at 62% 28%, rgba(214, 188, 146, 0.2) 0%, rgba(36, 31, 27, 0.96) 56%, #110f0d 100%)',
    accent: '#D8BC8E',
    svg: (
      <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect x="46" y="64" width="208" height="224" fill="none" stroke="#D8BC8E" strokeOpacity="0.28" strokeWidth="0.8" />
        <circle cx="178" cy="144" r="44" fill="#D8BC8E" fillOpacity="0.16" />
        <circle cx="122" cy="196" r="58" fill="none" stroke="#F2EFE9" strokeOpacity="0.16" strokeWidth="0.8" />
        <path d="M70 288 C110 218, 180 232, 232 162" fill="none" stroke="#D8BC8E" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="46" y1="242" x2="254" y2="242" stroke="#F2EFE9" strokeOpacity="0.1" strokeWidth="0.75" />
      </svg>
    ),
  },
  ferrymans_daughter: {
    bgStyle:
      'radial-gradient(circle at 40% 24%, rgba(122, 152, 168, 0.22) 0%, rgba(17, 26, 31, 0.96) 55%, #090c0e 100%)',
    accent: '#B7CBD4',
    svg: (
      <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <line x1="36" y1="184" x2="264" y2="184" stroke="#B7CBD4" strokeOpacity="0.32" strokeWidth="0.8" />
        <path d="M56 184 L150 96 L244 184" fill="none" stroke="#F2EFE9" strokeOpacity="0.22" strokeWidth="0.8" />
        <circle cx="150" cy="152" r="4" fill="#C8A45D" />
        <line x1="72" y1="204" x2="228" y2="204" stroke="#B7CBD4" strokeOpacity="0.22" strokeWidth="0.8" />
        <line x1="96" y1="224" x2="204" y2="224" stroke="#B7CBD4" strokeOpacity="0.16" strokeWidth="0.8" />
        <line x1="120" y1="244" x2="180" y2="244" stroke="#B7CBD4" strokeOpacity="0.12" strokeWidth="0.8" />
        <rect x="149.5" y="156" width="1" height="114" fill="#C8A45D" fillOpacity="0.4" />
      </svg>
    ),
  },
  salt_tungsten: {
    bgStyle:
      'radial-gradient(circle at 50% 42%, rgba(208, 150, 74, 0.28) 0%, rgba(28, 22, 16, 0.96) 52%, #0b0a09 100%)',
    accent: '#D8A258',
    svg: (
      <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <polygon points="150,52 248,266 52,266" fill="#D8A258" fillOpacity="0.09" />
        <polygon points="150,52 214,266 86,266" fill="none" stroke="#D8A258" strokeOpacity="0.34" strokeWidth="0.8" />
        <circle cx="150" cy="116" r="18" fill="none" stroke="#F2EFE9" strokeOpacity="0.28" strokeWidth="0.9" />
        <circle cx="150" cy="116" r="3.5" fill="#F2EFE9" />
        <rect x="44" y="266" width="212" height="1" fill="#F2EFE9" fillOpacity="0.18" />
      </svg>
    ),
  },
  blue_hour_transit: {
    bgStyle:
      'radial-gradient(circle at 50% 62%, rgba(114, 134, 178, 0.24) 0%, rgba(16, 20, 32, 0.96) 54%, #08090d 100%)',
    accent: '#AEBEE0',
    svg: (
      <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect x="64" y="72" width="44" height="168" fill="none" stroke="#AEBEE0" strokeOpacity="0.26" strokeWidth="0.8" />
        <rect x="128" y="72" width="44" height="168" fill="#AEBEE0" fillOpacity="0.06" stroke="#AEBEE0" strokeOpacity="0.38" strokeWidth="0.8" />
        <rect x="192" y="72" width="44" height="168" fill="none" stroke="#AEBEE0" strokeOpacity="0.26" strokeWidth="0.8" />
        <line x1="28" y1="262" x2="272" y2="262" stroke="#F2EFE9" strokeOpacity="0.2" strokeWidth="0.8" />
        <circle cx="150" cy="154" r="6" fill="#C8A45D" fillOpacity="0.8" />
      </svg>
    ),
  },
};

export function PosterArtwork({ film, className = '' }: PosterArtworkProps) {
  const [imageError, setImageError] = useState(false);

  if (film.posterUrl && !imageError) {
    return (
      <div className={`relative aspect-[3/4] w-full overflow-hidden bg-[#121215] ${className}`}>
        <img
          src={film.posterUrl}
          alt={`${film.title} theatrical poster artwork`}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/70 via-transparent to-[#0A0A0B]/15"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between text-[11px] tracking-wide text-[#F2EFE9]/80">
          <span className="font-medium tabular-nums">{film.catalogNumber}</span>
          <span className="truncate pl-2">{film.country}</span>
        </div>
      </div>
    );
  }

  const variant: ArtworkVariant = film.artworkVariant ?? 'winter_meridian';
  const design = ARCHIVAL_DESIGNS[variant];

  return (
    <div
      className={`relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden p-5 ${className}`}
      style={{ background: design.bgStyle }}
    >
      <div className="cinema-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
        {design.svg}
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-wide text-[#F2EFE9]/70">
        <span className="tabular-nums">{film.catalogNumber}</span>
        <span>{film.year}</span>
      </div>

      <div className="relative z-10 mt-auto border-t border-[#F2EFE9]/12 pt-3">
        <p className="font-display text-2xl font-medium leading-[1.05] tracking-tight text-[#F2EFE9]">
          {film.title}
        </p>
        <p className="mt-1.5 text-[11px] tracking-wide text-[#F2EFE9]/70">
          A film by {film.director}
        </p>
      </div>
    </div>
  );
}
