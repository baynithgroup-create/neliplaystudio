export type RoutePath =
  | '/'
  | '/pricing'
  | '/privacy'
  | '/refund-policy'
  | '/terms';

export type LicenseType = 'original' | 'licensed';

export type ArtworkVariant =
  | 'winter_meridian'
  | 'paper_orchards'
  | 'ferrymans_daughter'
  | 'salt_tungsten'
  | 'blue_hour_transit';

export interface Film {
  id: string;
  catalogNumber: string;
  title: string;
  director: string;
  year: number;
  runtimeMinutes: number;
  genres: string[];
  country: string;
  language: string;
  aspectRatio: string;
  licenseType: LicenseType;
  licenseNote: string;
  rentalPrice: number;
  buyPrice: number;
  bundlePrice: number;
  synopsis: string;
  directorNote: string;
  posterUrl?: string;
  heroUrl?: string;
  artworkVariant?: ArtworkVariant;
  trailerDuration: string;
  cast: string[];
  festivalSelection?: string;
  isFlagship?: boolean;
}

export interface PricingTier {
  id: 'rental' | 'ownership' | 'bundle';
  name: string;
  subtitle: string;
  priceLabel: string;
  basePrice: number;
  billingNote: string;
  description: string;
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface LegalDocument {
  route: RoutePath;
  kicker: string;
  title: string;
  effectiveDate: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}
