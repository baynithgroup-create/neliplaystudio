import { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Play, Search, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { ALL_FILMS, BRAND_ASSETS, STUDIO_NAME, formatTzs } from '../data/films';
import type { Film, RoutePath } from '../types/film';
import { GoogleMark } from './AuthModal';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  onOpenAuthModal: () => void;
  onSelectFilm: (film: Film) => void;
}

const NAV_ITEMS: { label: string; route: RoutePath }[] = [
  { label: 'Home', route: '/' },
  { label: 'Pricing', route: '/pricing' },
  { label: 'Privacy', route: '/privacy' },
  { label: 'Refund Policy', route: '/refund-policy' },
  { label: 'Terms', route: '/terms' },
];

export function Navbar({
  currentRoute,
  onNavigate,
  onOpenAuthModal,
  onSelectFilm,
}: NavbarProps) {
  const { creatorProfile } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setSearchQuery('');
      }
    };
    if (searchOpen) {
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ALL_FILMS.slice(0, 5);
    return ALL_FILMS.filter(
      (f) =>
        f.title.toLowerCase().includes(q) ||
        f.director.toLowerCase().includes(q) ||
        f.country.toLowerCase().includes(q) ||
        f.genres.some((g) => g.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const handleLinkClick = (route: RoutePath) => {
    setMobileOpen(false);
    setSearchOpen(false);
    onNavigate(route);
  };

  const handlePrimaryCta = () => {
    setMobileOpen(false);
    setSearchOpen(false);
    if (creatorProfile) {
      onNavigate('/studio');
    } else {
      onOpenAuthModal();
    }
  };

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-40 border-b bg-[#0B0B0D]/95 backdrop-blur-md transition-colors ${
        scrolled || mobileOpen || searchOpen ? 'border-white/14' : 'border-white/8'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:gap-6 lg:px-10">
        {/* Zone 1: Brand lockup */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap hover:opacity-90"
        >
          <img
            src={BRAND_ASSETS.iconUrl}
            alt={STUDIO_NAME}
            className="h-7 w-7 shrink-0 object-contain"
          />
          <span className="text-[15px] font-semibold tracking-tight text-[#F4F4F5]">
            {STUDIO_NAME}
          </span>
        </a>

        {/* Zone 2: Concise nav links */}
        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                className={`relative shrink-0 py-1 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  active ? 'text-[#F4F4F5]' : 'text-[#9A9AA2] hover:text-[#F4F4F5]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="brand-accent-bar absolute right-0 -bottom-[21px] left-0 h-[2px]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Search icon + Auth-aligned CTA */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setSearchOpen((prev) => !prev);
            }}
            aria-label={searchOpen ? 'Close film search' : 'Search films'}
            aria-expanded={searchOpen}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-[3px] border transition-colors ${
              searchOpen
                ? 'border-[#E5B869]/60 bg-[#E5B869]/10 text-[#E5B869]'
                : 'border-white/12 text-[#C4C4CC] hover:border-white/30 hover:text-[#F4F4F5]'
            }`}
          >
            {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </button>

          {creatorProfile ? (
            <button
              type="button"
              onClick={handlePrimaryCta}
              className="hidden min-h-[38px] shrink-0 items-center gap-2 rounded-[3px] border border-[#E5B869]/45 bg-[#121215] px-3 py-1.5 text-xs font-semibold text-[#F4F4F5] whitespace-nowrap transition-colors hover:border-[#E5B869] md:inline-flex"
            >
              {creatorProfile.avatarUrl ? (
                <img
                  src={creatorProfile.avatarUrl}
                  alt={creatorProfile.name}
                  referrerPolicy="no-referrer"
                  className="h-5 w-5 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E5B869] text-[10px] font-bold text-[#0B0B0D]">
                  {creatorProfile.name[0]?.toUpperCase() || 'S'}
                </span>
              )}
              <span>Studio</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePrimaryCta}
              className="hidden min-h-[38px] shrink-0 items-center gap-2 rounded-[3px] bg-white px-3.5 py-2 text-xs font-semibold text-[#111113] whitespace-nowrap transition-colors hover:bg-[#F4F4F5] md:inline-flex"
            >
              <GoogleMark className="h-3.5 w-3.5" />
              <span>Continue with Google</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setMobileOpen((prev) => !prev);
            }}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-white/15 text-[#F4F4F5] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Expandable Catalog Search Bar */}
      {searchOpen && (
        <div className="border-t border-white/10 bg-[#0B0B0D]/98 px-5 py-4 backdrop-blur-md sm:px-8 lg:px-10">
          <div className="mx-auto max-w-[1360px]">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6E6E77]" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search films by title, director, country, or genre..."
                className="w-full rounded-[4px] border border-white/15 bg-[#121215] py-2.5 pr-10 pl-10 text-sm text-[#F4F4F5] placeholder:text-[#6E6E77] focus:border-[#E5B869] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 text-[#6E6E77] hover:text-[#F4F4F5]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="mt-3 divide-y divide-white/6">
              {searchResults.length === 0 ? (
                <p className="py-3 text-xs text-[#9A9AA2]">
                  No films matched &ldquo;{searchQuery}&rdquo;. Try searching for
                  Swahili, Thriller, Documentary, or Tanzania.
                </p>
              ) : (
                searchResults.map((film) => (
                  <button
                    key={film.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                      onSelectFilm(film);
                    }}
                    className="flex w-full items-center justify-between gap-4 py-2.5 text-left transition-colors hover:bg-white/4"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#F4F4F5]">
                        {film.title}
                      </p>
                      <p className="truncate text-xs text-[#9A9AA2]">
                        {film.director} · {film.genres.join(', ')} ·{' '}
                        <span className="tabular-nums">{film.runtimeMinutes} min</span> ·{' '}
                        {film.country}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="hidden text-xs tabular-nums text-[#E5B869] sm:inline">
                        ${film.rentalPrice.toFixed(2)} / {formatTzs(film.rentalPrice)}
                      </span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-[#F4F4F5]">
                        <Play className="h-3 w-3 fill-current" />
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B0B0D] px-5 py-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  className={`flex min-h-[44px] items-center border-b border-white/6 text-sm font-medium ${
                    active ? 'text-[#E5B869]' : 'text-[#9A9AA2]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/studio"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/studio');
              }}
              className={`flex min-h-[44px] items-center border-b border-white/6 text-sm font-medium ${
                currentRoute === '/studio' ? 'text-[#E5B869]' : 'text-[#9A9AA2]'
              }`}
            >
              Creator Studio
            </a>
          </nav>

          <button
            type="button"
            onClick={handlePrimaryCta}
            className={`mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[3px] px-5 py-2.5 text-sm font-semibold ${
              creatorProfile
                ? 'btn-gold'
                : 'bg-white text-[#111113] hover:bg-[#F4F4F5]'
            }`}
          >
            {creatorProfile ? (
              <span>Open Studio ({creatorProfile.name.split(' ')[0]})</span>
            ) : (
              <>
                <GoogleMark />
                <span>Continue with Google</span>
              </>
            )}
          </button>
        </div>
      )}
    </header>
  );
}
