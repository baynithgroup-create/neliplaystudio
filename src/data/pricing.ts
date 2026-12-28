import type { FaqItem, PricingTier } from '../types/film';
import { LEGAL_BUSINESS_NAME, STUDIO_NAME } from './films';

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'rental',
    name: '48-Hour Digital Rental',
    subtitle: 'Instant single-film streaming pass',
    priceLabel: '$2.99',
    basePrice: 2.99,
    billingNote: 'One-time payment · No subscription',
    description:
      'Ideal for an unhurried evening screening. Start watching whenever you are ready within 30 days of purchase.',
    features: [
      '4K Ultra HD & 1080p adaptive streaming',
      '48 hours to finish once playback starts',
      'Original audio track & 5.1 surround mix',
      'Multilingual closed captions & subtitles',
      'Stream on desktop, mobile, AirPlay & Chromecast',
    ],
    ctaLabel: 'Proceed to Checkout',
  },
  {
    id: 'ownership',
    name: 'Permanent Digital Ownership',
    subtitle: 'Lifetime stream + DRM-free download',
    priceLabel: '$7.99',
    basePrice: 7.99,
    billingNote: 'One-time payment · Keep forever',
    description:
      'Own a permanent personal copy of the film with unrestricted replay and archival offline viewing across your devices.',
    features: [
      'Unlimited lifetime 4K streaming access',
      'DRM-free 1080p & 4K MP4 personal download',
      'Uncompressed stereo & 5.1 theatrical audio',
      'Downloadable SRT subtitle files included',
      'Supports direct filmmaker revenue sharing',
    ],
    ctaLabel: 'Proceed to Checkout',
    highlighted: true,
  },
  {
    id: 'bundle',
    name: 'Collector’s Digital Bundle',
    subtitle: 'Complete edition + archival supplements',
    priceLabel: '$14.99',
    basePrice: 14.99,
    billingNote: 'One-time payment · Limited edition notes',
    description:
      'Designed for cinephiles who value craft. Includes the feature master alongside behind-the-scenes material and production documents.',
    features: [
      'Everything in Permanent Digital Ownership',
      'Behind-the-scenes making-of featurette (25–40 min)',
      'Annotated shooting script & director’s notes PDF',
      'Director’s audio commentary & essay booklet',
      'High-resolution theatrical poster & film stills pack',
    ],
    ctaLabel: 'Proceed to Checkout',
  },
];

export const PRICING_FAQS: FaqItem[] = [
  {
    id: 'instant-access',
    question: 'How quickly do I get access after purchase?',
    answer:
      'Access is immediate. Once your one-time payment is confirmed by Paddle, your viewing link and receipt email are dispatched automatically so you can begin streaming or downloading your archival files within seconds.',
  },
  {
    id: 'supported-devices',
    question: 'Which devices and browsers are supported?',
    answer:
      'Our web screening room runs smoothly in Chrome, Safari, Firefox, and Edge on macOS, Windows, Linux, iOS, and Android. Cast wirelessly to living-room televisions using Apple AirPlay or Google Chromecast. Owned and Collector’s titles also include standard MP4 files compatible with VLC, QuickTime, Plex, and smart TVs.',
  },
  {
    id: 'subscription',
    question: 'Is this a recurring subscription?',
    answer: `No. Every rental, purchase, and collector’s bundle on ${STUDIO_NAME} is a transparent one-time transaction. You are never enrolled in auto-renewing fees or hidden memberships.`,
  },
  {
    id: 'payment-security',
    question: 'How are payments and global taxes handled?',
    answer: `All orders for ${STUDIO_NAME} (operated by ${LEGAL_BUSINESS_NAME}) are securely processed by Paddle as our Merchant of Record. Paddle handles encrypted card, PayPal, and Apple Pay transactions, local sales tax or VAT calculation, and compliant invoicing worldwide. We never store your raw credit card details.`,
  },
  {
    id: 'refund-eligibility',
    question: 'What if I experience a technical issue or buy by mistake?',
    answer:
      'We offer refunds within 14 days for technical playback defects we cannot resolve, duplicate charges, or accidental purchases where the film has not yet been streamed or downloaded. See our Refund Policy for complete details.',
  },
];
