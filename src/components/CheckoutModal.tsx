import { useEffect } from 'react';
import { Check, Lock, X } from 'lucide-react';
import { PRICING_TIERS } from '../data/pricing';
import type { Film, PricingTier } from '../types/film';

interface CheckoutModalProps {
  open: boolean;
  film: Film;
  selectedTierId: PricingTier['id'];
  onChangeTier: (tierId: PricingTier['id']) => void;
  onClose: () => void;
  onOpenPricingPage: () => void;
}

export function CheckoutModal({
  open,
  film,
  selectedTierId,
  onChangeTier,
  onClose,
  onOpenPricingPage,
}: CheckoutModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const activeTier =
    PRICING_TIERS.find((t) => t.id === selectedTierId) ?? PRICING_TIERS[1];

  const getFilmTierPrice = (tierId: PricingTier['id']) => {
    if (tierId === 'rental') return film.rentalPrice;
    if (tierId === 'ownership') return film.buyPrice;
    return film.bundlePrice;
  };

  const activePrice = getFilmTierPrice(activeTier.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050506]/86 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-sm border border-[#F2EFE9]/14 bg-[#121215] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[#F2EFE9]/10 px-6 py-5">
          <div>
            <p className="text-xs font-medium text-[#C8A45D]">
              Digital License Selection
            </p>
            <h2
              id="checkout-modal-title"
              className="font-display mt-1 text-2xl font-medium text-[#F2EFE9]"
            >
              {film.title}
            </h2>
            <p className="mt-1 text-xs text-[#9A968D]">
              Directed by {film.director} · {film.year} · {film.runtimeMinutes} min ·{' '}
              {film.licenseType === 'original' ? 'Original Production' : 'Licensed Release'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout preview"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#F2EFE9]/15 text-[#F2EFE9]/80 transition-colors hover:border-[#F2EFE9]/35 hover:text-[#F2EFE9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 px-6 py-5">
          {PRICING_TIERS.map((tier) => {
            const isSelected = tier.id === selectedTierId;
            const tierPrice = getFilmTierPrice(tier.id);
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onChangeTier(tier.id)}
                className={`flex w-full items-start justify-between gap-4 rounded-sm border p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-[#C8A45D]/70 bg-[#C8A45D]/8'
                    : 'border-[#F2EFE9]/10 bg-[#17171B]/60 hover:border-[#F2EFE9]/25'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? 'border-[#C8A45D] bg-[#C8A45D] text-[#0A0A0B]'
                        : 'border-[#F2EFE9]/30'
                    }`}
                  >
                    {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#F2EFE9]">{tier.name}</p>
                    <p className="mt-0.5 text-xs text-[#9A968D]">{tier.subtitle}</p>
                  </div>
                </div>
                <span className="text-sm font-semibold tabular-nums text-[#F2EFE9] shrink-0">
                  ${tierPrice.toFixed(2)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="border-t border-[#F2EFE9]/10 bg-[#0E0E11] px-6 py-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#9A968D]">Total (one-time payment)</span>
            <span className="font-semibold tabular-nums text-[#F2EFE9]">
              ${activePrice.toFixed(2)} USD
            </span>
          </div>
          <p className="mt-1 text-xs text-[#9A968D]">
            Local VAT/sales tax calculated automatically at Paddle checkout.
          </p>

          <div className="mt-4 rounded-sm border border-[#F2EFE9]/10 bg-[#151519] px-3.5 py-2.5 text-xs leading-relaxed text-[#9A968D]">
            UI Preview: Checkout is currently a visual placeholder. In production,
            clicking below launches the encrypted{' '}
            <span className="text-[#F2EFE9]">Paddle</span> overlay as Merchant of Record.
          </div>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#C8A45D] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#0A0A0B] transition-colors hover:bg-[#D8B773]"
            >
              <Lock className="h-3.5 w-3.5" />
              Proceed to Checkout
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenPricingPage();
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#F2EFE9]/18 px-4 py-2.5 text-xs font-medium text-[#F2EFE9] transition-colors hover:border-[#F2EFE9]/35"
            >
              Compare Editions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
