import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_NAME } from '../data/films';
import type { RoutePath } from '../types/film';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  onPrimaryAction: () => void;
}

const NAV_ITEMS: { label: string; route: RoutePath }[] = [
  { label: 'Catalog', route: '/' },
  { label: 'Pricing', route: '/pricing' },
  { label: 'Privacy', route: '/privacy' },
  { label: 'Refunds', route: '/refund-policy' },
  { label: 'Terms', route: '/terms' },
];

export function Navbar({ currentRoute, onNavigate, onPrimaryAction }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (route: RoutePath) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#F2EFE9]/10 bg-[#0A0A0B]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#0A0A0B]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-display text-2xl font-medium tracking-tight text-[#F2EFE9] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
        >
          {STUDIO_NAME}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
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
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-[#F2EFE9]' : 'text-[#9A968D] hover:text-[#F2EFE9]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-0.5 left-0 h-px bg-[#C8A45D] transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="hidden rounded-sm bg-[#C8A45D] px-4 py-2 text-xs font-semibold tracking-wide text-[#0A0A0B] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#D8B773] md:inline-flex"
          >
            Buy / Rent
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F2EFE9]/15 text-[#F2EFE9] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#F2EFE9]/10 bg-[#0A0A0B]/98 px-6 py-5 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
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
                  className={`flex min-h-[44px] items-center border-b border-[#F2EFE9]/6 text-sm font-medium ${
                    active ? 'text-[#C8A45D]' : 'text-[#F2EFE9]/85'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onPrimaryAction();
            }}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#C8A45D] px-5 py-2.5 text-sm font-semibold text-[#0A0A0B]"
          >
            Buy / Rent
          </button>
        </div>
      )}
    </header>
  );
}
