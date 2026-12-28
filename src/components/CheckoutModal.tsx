import { useEffect } from 'react';
import { Check, Lock, X } from 'lucide-react';
import { LEGAL_BUSINESS_NAME, formatTzs } from '../data/films';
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

  const getFilmTierPrice = (tierId: PricingTier['id']) => {
    if (tierId === 'rental') return film.rentalPrice;
    if (tierId === 'ownership') return film.buyPrice;
    return film.bundlePrice;
  };

  const activePrice = getFilmTierPrice(selectedTierId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[3px] border border-white/14 bg-[#121215]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h2
              id="checkout-modal-title"
              className="font-display text-2xl font-medium text-[#F4F4F5]"
            >
              {film.title}
            </h2>
            <p className="mt-1 text-xs text-[#9A9AA2]">
              {film.director} · {film.year} · {film.runtimeMinutes} min
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-white/15 text-[#F4F4F5] hover:border-white/35"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2.5 px-6 py-5">
          {PRICING_TIERS.map((tier) => {
            const isSelected = tier.id === selectedTierId;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onChangeTier(tier.id)}
                className={`flex w-full items-start justify-between gap-4 rounded-[3px] border p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-white/40 bg-[#1A1A1F]'
                    : 'border-white/10 bg-[#0B0B0D] hover:border-white/22'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? 'border-[#E11D74] bg-[#E11D74] text-white'
                        : 'border-white/30'
                    }`}
                  >
                    {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-[#F4F4F5]">{tier.name}</p>
                    <p className="mt-0.5 text-xs text-[#9A9AA2]">{tier.subtitle}</p>
                  </div>
                </div>
                <span className="text-sm font-semibold tabular-nums text-[#F4F4F5] shrink-0">
                  ${getFilmTierPrice(tier.id).toFixed(2)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="border-t border-white/10 bg-[#0B0B0D] px-6 py-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#9A9AA2]">Total (one-time)</span>
            <span className="text-right font-semibold tabular-nums text-[#F4F4F5]">
              ${activePrice.toFixed(2)} USD
              <span className="ml-2 text-xs font-normal text-[#0284C7]">
                ({formatTzs(activePrice)})
              </span>
            </span>
          </div>
          <p className="mt-1 text-xs text-[#6E6E77]">
            Sold by {LEGAL_BUSINESS_NAME} via Paddle (Merchant of Record).
          </p>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="btn-brand inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-[3px] px-5 py-2.5 text-xs font-semibold"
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
              className="btn-outline inline-flex min-h-[44px] items-center justify-center rounded-[3px] px-4 py-2.5 text-xs font-medium"
            >
              Compare Plans
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
