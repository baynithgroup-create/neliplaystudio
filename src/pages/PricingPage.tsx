import { useState } from 'react';
import { Check, ChevronDown, Lock, ShieldCheck } from 'lucide-react';
import { ALL_FILMS, FLAGSHIP_FILM, STUDIO_CONTACT_EMAIL } from '../data/films';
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
    <div className="bg-[#0A0A0B] pt-28 pb-20 text-[#F2EFE9] lg:pt-32 lg:pb-28">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-wide text-[#C8A45D]">
            Transparent Digital Editions
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.5rem,5vw,4rem)] font-medium leading-[1.04] tracking-tight text-[#F2EFE9]">
            One-time pricing. No subscriptions.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#9A968D]">
            Rent for an evening, own a permanent DRM-free digital master, or collect
            the complete archival bundle with behind-the-scenes material and scripts.
          </p>
        </div>

        {/* Film selector toolbar */}
        <div className="mx-auto mt-10 flex max-w-xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-sm border border-[#F2EFE9]/10 bg-[#121215] px-4 py-3">
          <label htmlFor="pricing-film-select" className="text-xs font-medium text-[#9A968D] whitespace-nowrap">
            Preview pricing for:
          </label>
          <select
            id="pricing-film-select"
            value={selectedFilm.id}
            onChange={(e) => {
              const found = ALL_FILMS.find((f) => f.id === e.target.value);
              if (found) onSelectFilm(found);
            }}
            className="w-full rounded-sm border border-[#F2EFE9]/14 bg-[#0A0A0B] px-3 py-2 text-sm text-[#F2EFE9] sm:w-auto sm:min-w-[260px]"
          >
            {ALL_FILMS.map((film) => (
              <option key={film.id} value={film.id}>
                {film.title} ({film.year}) — {film.licenseType === 'original' ? 'Original' : 'Licensed'}
              </option>
            ))}
          </select>
        </div>

        {/* 3 Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_TIERS.map((tier) => {
            const price = getTierPrice(tier);
            const isHighlighted = Boolean(tier.highlighted);
            return (
              <article
                key={tier.id}
                className={`flex flex-col rounded-sm p-7 sm:p-8 ${
                  isHighlighted ? 'glass-panel-gold' : 'glass-panel'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-medium text-[#F2EFE9]">
                      {tier.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#9A968D]">{tier.subtitle}</p>
                  </div>
                  {isHighlighted && (
                    <span className="text-[11px] font-semibold tracking-wide text-[#C8A45D] shrink-0">
                      Most chosen
                    </span>
                  )}
                </div>

                <div className="mt-7 border-b border-[#F2EFE9]/10 pb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl font-medium tabular-nums text-[#F2EFE9]">
                      ${price.toFixed(2)}
                    </span>
                    <span className="text-xs text-[#9A968D]">USD</span>
                  </div>
                  <p className="mt-2 text-xs text-[#9A968D]">{tier.billingNote}</p>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-[#F2EFE9]/82">
                  {tier.description}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#F2EFE9]/85"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onProceedToCheckout(selectedFilm, tier.id)}
                  className={`mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm px-5 py-3 text-xs font-semibold tracking-wide transition-colors ${
                    isHighlighted
                      ? 'bg-[#C8A45D] text-[#0A0A0B] hover:bg-[#D8B773]'
                      : 'border border-[#F2EFE9]/20 bg-transparent text-[#F2EFE9] hover:border-[#F2EFE9]/45 hover:bg-[#F2EFE9]/6'
                  }`}
                >
                  <Lock className="h-3.5 w-3.5" />
                  {tier.ctaLabel}
                </button>
              </article>
            );
          })}
        </div>

        {/* Paddle Merchant of Record Notice */}
        <div className="mt-10 flex flex-col gap-3 rounded-sm border border-[#F2EFE9]/10 bg-[#101013] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A45D]" />
            <p className="text-sm leading-relaxed text-[#9A968D]">
              Payments are securely processed by{' '}
              <span className="font-medium text-[#F2EFE9]">Paddle</span> as our
              Merchant of Record. Paddle handles global card, PayPal, and Apple Pay
              billing, local sales tax/VAT calculation, and compliant invoicing.
            </p>
          </div>
          <a
            href="/refund-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/refund-policy');
            }}
            className="text-xs font-medium text-[#C8A45D] whitespace-nowrap underline-offset-4 hover:underline"
          >
            Read Refund Policy
          </a>
        </div>

        {/* FAQ Accordion */}
        <section className="mx-auto mt-20 max-w-3xl">
          <div className="border-b border-[#F2EFE9]/10 pb-5">
            <p className="text-xs font-medium tracking-wide text-[#C8A45D]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium text-[#F2EFE9]">
              Access, devices & payment security
            </h2>
          </div>

          <div className="divide-y divide-[#F2EFE9]/10 border-b border-[#F2EFE9]/10">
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
                    <span className="text-base font-medium text-[#F2EFE9]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#C8A45D] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-[#9A968D]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-sm text-[#9A968D]">
            Need help with a purchase or institutional screening license? Contact{' '}
            <a
              href={`mailto:${STUDIO_CONTACT_EMAIL}`}
              className="text-[#C8A45D] underline-offset-4 hover:underline"
            >
              {STUDIO_CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
