export type RoutePath =
  | '/'
  | '/studio'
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

export interface StudioSubmission {
  id: string;
  title: string;
  director: string;
  year: number;
  runtimeMinutes: number;
  genre: string;
  country: string;
  language: string;
  aspectRatio: string;
  rentalPrice: number;
  buyPrice: number;
  bundlePrice: number;
  synopsis: string;
  trailerUrl?: string;
  deliveryUrl?: string;
  status: 'Draft (Local Preview)' | 'Submitted for Review';
  submittedAt: string;
}

export interface WireTransferDetails {
  accountHolder: string;
  bankName: string;
  bankCountry: string;
  accountNumber: string;
  swiftCode: string;
  routingCode: string;
  currency: 'USD' | 'EUR' | 'GBP' | 'TZS';
  bankAddress: string;
  updatedAt?: string;
}

export interface CreatorProfile {
  uid: string;
  name: string;
  email: string;
  avatarUrl: string;
  provider: 'google';
}

export interface FirestoreSubmission {
  id: string;
  ownerId: string;
  title: string;
  director: string;
  cast?: string;
  genre: string;
  language: string;
  country?: string;
  year: number;
  runtimeMinutes: number;
  synopsis: string;
  rentalPriceUsd: number;
  buyPriceUsd: number;
  rentalPriceTzs?: number;
  buyPriceTzs?: number;
  creatorSharePct: number;
  posterFileName?: string;
  keyArtFileName?: string;
  masterFileName?: string;
  subtitleFileName?: string;
  trailerUrl?: string;
  syndicationPlatforms: string[];
  rightsConfirmed: boolean;
  status: 'draft' | 'in_review';
  createdAtLabel: string;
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
