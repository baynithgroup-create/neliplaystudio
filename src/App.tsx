import { useCallback, useEffect, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { TrailerModal } from './components/TrailerModal';
import { useAuth } from './contexts/AuthContext';
import { FLAGSHIP_FILM } from './data/films';
import { PRIVACY_DOCUMENT, REFUND_DOCUMENT, TERMS_DOCUMENT } from './data/legal';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { PricingPage } from './pages/PricingPage';
import { StudioPage } from './pages/StudioPage';
import type { Film, PricingTier, RoutePath } from './types/film';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/studio',
  '/pricing',
  '/privacy',
  '/refund-policy',
  '/terms',
];

function resolveRouteFromLocation(): RoutePath {
  if (typeof window === 'undefined') return '/';
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(pathname as RoutePath)) {
    return pathname as RoutePath;
  }
  return '/';
}

export default function App() {
  const { user } = useAuth();
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() =>
    resolveRouteFromLocation()
  );
  const [trailerFilm, setTrailerFilm] = useState<Film | null>(null);
  const [selectedFilm, setSelectedFilm] = useState<Film>(FLAGSHIP_FILM);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [selectedTierId, setSelectedTierId] =
    useState<PricingTier['id']>('ownership');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(resolveRouteFromLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((route: RoutePath) => {
    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenCheckout = useCallback(
    (film: Film, tierId: PricingTier['id'] = 'ownership') => {
      setSelectedFilm(film);
      setSelectedTierId(tierId);
      setCheckoutOpen(true);
    },
    []
  );

  const handleStudioEntry = useCallback(
    (route: RoutePath) => {
      if (route === '/studio' && !user) {
        setAuthModalOpen(true);
        return;
      }
      navigate(route);
    },
    [navigate, user]
  );

  const renderPage = () => {
    switch (currentRoute) {
      case '/studio':
        return <StudioPage onOpenAuthModal={() => setAuthModalOpen(true)} />;
      case '/pricing':
        return (
          <PricingPage
            selectedFilm={selectedFilm}
            onSelectFilm={setSelectedFilm}
            onProceedToCheckout={(film, tierId) => handleOpenCheckout(film, tierId)}
            onNavigate={navigate}
          />
        );
      case '/privacy':
        return <LegalPage document={PRIVACY_DOCUMENT} onNavigate={navigate} />;
      case '/refund-policy':
        return <LegalPage document={REFUND_DOCUMENT} onNavigate={navigate} />;
      case '/terms':
        return <LegalPage document={TERMS_DOCUMENT} onNavigate={navigate} />;
      case '/':
      default:
        return (
          <HomePage
            onWatchTrailer={(film) => setTrailerFilm(film)}
            onBuyOrRent={(film) => handleOpenCheckout(film, 'ownership')}
            onNavigate={handleStudioEntry}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F4F4F5] flex flex-col">
      <Navbar
        currentRoute={currentRoute}
        onNavigate={navigate}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        onSelectFilm={(film) => setTrailerFilm(film)}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={() => navigate('/studio')}
      />

      <TrailerModal
        film={trailerFilm}
        onClose={() => setTrailerFilm(null)}
        onBuyOrRent={(film) => handleOpenCheckout(film, 'ownership')}
      />

      <CheckoutModal
        open={checkoutOpen}
        film={selectedFilm}
        selectedTierId={selectedTierId}
        onChangeTier={setSelectedTierId}
        onClose={() => setCheckoutOpen(false)}
        onOpenPricingPage={() => navigate('/pricing')}
      />
    </div>
  );
}
