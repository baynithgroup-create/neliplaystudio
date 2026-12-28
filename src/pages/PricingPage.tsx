import { useState } from 'react';
import { Check, ChevronDown, Lock } from 'lucide-react';
import {
  ALL_FILMS,
  FLAGSHIP_FILM,
  LEGAL_BUSINESS_NAME,
  REGISTRATION_NUMBER,
  STUDIO_CONTACT_EMAIL,
  STUDIO_NAME,
  formatTzs,
} from '../data/films';
import { PRICING_FAQS, PRICING_TIERS } from '../data/pricing';
import type { Film, PricingTier, RoutePath } from '../types/film';

interface PricingPageProps {
  selectedFilm: Film;
  onSelectFilm: (film: Film) => void;
  onProceedToCheckout: (film: Film, tierId: PricingTier['id']) => void;
  onNavigate: (route: RoutePath) => void;
}

export function PricingPage({
  selectedFilm,
  onSelectFilm,
  onProceedToCheckout,
  onNavigate,
}: PricingPageProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(PRICING_FAQS[0].id);

  const getTierPrice = (tier: PricingTier) => {
    const active = selectedFilm ?? FLAGSHIP_FILM;
    if (tier.id === 'rental') return active.rentalPrice;
    if (tier.id === 'ownership') return active.buyPrice;
    return active.bundlePrice;
  };

  return (
    <div className="bg-[#0B0B0D] py-12 text-[#F4F4F5] lg:py-20">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#9A9AA2]">
            {STUDIO_NAME} · Viewer Pricing
          </p>
          <h1 className="font-display mt-2 text-4xl font-medium tracking-tight text-[#F4F4F5] sm:text-5xl">
            One-time pricing. No subscriptions.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#9A9AA2]">
            Rent a film for 48 hours, own a permanent DRM-free download, or choose the
            Collector’s Bundle with production notes and scripts.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-y border-white/10 py-4 sm:flex-row sm:items-center sm:justify-between">
          <label
            htmlFor="pricing-film-select"
            className="text-xs font-medium text-[#9A9AA2]"
          >
            Preview pricing for title:
          </label>
          <select
            id="pricing-film-select"
            value={selectedFilm.id}
            onChange={(e) => {
              const found = ALL_FILMS.find((f) => f.id === e.target.value);
              if (found) onSelectFilm(found);
            }}
            className="w-full rounded-[3px] border border-white/15 bg-[#121215] px-3 py-2 text-sm text-[#F4F4F5] sm:w-auto sm:min-w-[280px]"
          >
            {ALL_FILMS.map((film) => (
              <option key={film.id} value={film.id}>
                {film.title} ({film.year}) —{' '}
                {film.licenseType === 'original' ? 'Original' : 'Licensed'}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_TIERS.map((tier) => {
            const price = getTierPrice(tier);
            const isHighlighted = Boolean(tier.highlighted);
            return (
              <article
                key={tier.id}
                className={`flex flex-col rounded-[3px] border p-7 ${
                  isHighlighted
                    ? 'border-white/35 bg-[#151518]'
                    : 'border-white/10 bg-[#121215]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-[#F4F4F5]">
                      {tier.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#9A9AA2]">{tier.subtitle}</p>
                  </div>
                  {isHighlighted && (
                    <span className="text-xs font-medium text-[#E11D74] shrink-0">
                      Popular
                    </span>
                  )}
                </div>

                <div className="mt-6 border-b border-white/10 pb-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl font-medium tabular-nums text-[#F4F4F5]">
                      ${price.toFixed(2)}
                    </span>
                    <span className="text-xs text-[#6E6E77]">USD</span>
                  </div>
                  <p className="mt-1 text-xs font-medium tabular-nums text-[#0284C7]">
                    {formatTzs(price)}
                  </p>
                  <p className="mt-1 text-xs text-[#9A9AA2]">{tier.billingNote}</p>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#C4C4CC]">
                  {tier.description}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#C4C4CC]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9A9AA2]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onProceedToCheckout(selectedFilm, tier.id)}
                  className={`mt-7 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[3px] px-5 py-2.5 text-xs font-semibold ${
                    isHighlighted ? 'btn-brand' : 'btn-outline'
                  }`}
                >
                  <Lock className="h-3.5 w-3.5" />
                  {tier.ctaLabel}
                </button>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-[3px] border border-white/10 bg-[#121215] px-5 py-4 text-sm text-[#9A9AA2] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Payments for <span className="text-[#F4F4F5]">{STUDIO_NAME}</span> (
            {LEGAL_BUSINESS_NAME}, Reg. No. {REGISTRATION_NUMBER}) are securely
            processed by <span className="text-[#F4F4F5]">Paddle</span> as Merchant of
            Record.
          </p>
          <a
            href="/refund-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/refund-policy');
            }}
            className="text-xs font-medium text-[#F4F4F5] whitespace-nowrap underline underline-offset-4 hover:text-[#E11D74]"
          >
            Refund Policy
          </a>
        </div>

        <section className="mt-16 max-w-3xl">
          <h2 className="font-display border-b border-white/10 pb-4 text-3xl font-medium text-[#F4F4F5]">
            Frequently asked questions
          </h2>

          <div className="divide-y divide-white/10 border-b border-white/10">
            {PRICING_FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-sm font-medium text-[#F4F4F5]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9A9AA2] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-[#9A9AA2]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-sm text-[#9A9AA2]">
            Support:{' '}
            <a
              href={`mailto:${STUDIO_CONTACT_EMAIL}`}
              className="text-[#F4F4F5] underline underline-offset-4 hover:text-[#E11D74]"
            >
              {STUDIO_CONTACT_EMAIL}
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
