import type { Film } from '../types/film';

export const STUDIO_NAME = 'Neliplay Originals';
export const LEGAL_BUSINESS_NAME = 'NELIFY COMMERCIAL';
export const REGISTRATION_NUMBER = '714516';
export const STUDIO_CONTACT_EMAIL = 'nelifyofficial@gmail.com';
export const STUDIO_PHONE = '+255 760 816 851';
export const STUDIO_ADDRESS =
  'Sinza C, Igesa Road opposite Mirado Hall, Ubungo District, Dar es Salaam, Tanzania';
export const STUDIO_PO_BOX = 'P.O. Box 55068';

export const CREATOR_REVENUE_SHARE_PCT = 70;
export const PLATFORM_FEE_PCT = 30;
export const TZS_PER_USD = 2500;

export function formatTzs(usd: number): string {
  const rounded = Math.round((usd * TZS_PER_USD) / 500) * 500;
  return `TZS ${rounded.toLocaleString('en-US')}`;
}

export function formatDualPrice(usd: number): string {
  return `$${usd.toFixed(2)} / ${formatTzs(usd)}`;
}

export const BRAND_ASSETS = {
  iconUrl:
    '/assets/aistudio/Neon_Gradient_3D_N_Icon-removebg-preview_4284b33f.png',
  wordmarkUrl:
    '/assets/aistudio/bda27b22-712b-4373-8edd-ecf3617d9ffe__1__117bfafa.png',
  wavesUrl: '/assets/aistudio/Neon_Spectrum_Fluid_Waves_384d54f8.png',
};

export const REGISTERED_ENTITY = {
  legalName: LEGAL_BUSINESS_NAME,
  tradingBrand: STUDIO_NAME,
  registryAgency: 'BRELA — Business Registrations and Licensing Agency',
  act: 'The Business Names Act (Cap 213)',
  country: 'The United Republic of Tanzania',
  registrationNumber: REGISTRATION_NUMBER,
  registrationDate: 'September 3, 2026',
  address: STUDIO_ADDRESS,
  poBox: STUDIO_PO_BOX,
  email: STUDIO_CONTACT_EMAIL,
  phone: STUDIO_PHONE,
  activities: [
    '591101 — Production of motion pictures, videos, television programmes or commercials',
    '591303 — Acquiring film, video tape and DVD distribution rights',
    '592041 — Acquiring and registering copyrights for musical compositions',
    '461083 — Online wholesale and retail trade',
  ],
};

export const SYNDICATION_PLATFORMS = [
  {
    id: 'neliplay-global-tvod',
    name: 'Neliplay Global TVOD',
    description: 'Direct Web & App sales (100+ countries via Paddle & Mobile Money)',
    region: 'Worldwide',
    recommended: true,
  },
  {
    id: 'azam-tv',
    name: 'Azam TV / AzamMax',
    description: 'East Africa broadcast & streaming syndication (revenue share per view)',
    region: 'East Africa',
    recommended: true,
  },
  {
    id: 'amazon-prime-direct',
    name: 'Amazon Prime Video Direct',
    description: 'Global TVOD / SVOD syndication (North America, UK, Europe)',
    region: 'Global',
    recommended: true,
  },
  {
    id: 'dstv-maisha-magic',
    name: 'DStv / Maisha Magic',
    description: 'East & Central Africa cable licensing (direct acquisition review)',
    region: 'East & Central Africa',
    recommended: false,
  },
  {
    id: 'zuku-tv',
    name: 'Zuku TV',
    description: 'Regional East Africa movie channels & cable distribution',
    region: 'East Africa',
    recommended: false,
  },
  {
    id: 'youtube-movies',
    name: 'YouTube Movies / Rentals',
    description: 'Worldwide rental & ad-supported syndication window',
    region: 'Worldwide',
    recommended: false,
  },
];

export const FLAGSHIP_FILM_ID = 'siri-ya-nyika';

export const ORIGINAL_FILMS: Film[] = [
  {
    id: 'siri-ya-nyika',
    catalogNumber: 'NP-016',
    title: 'Siri ya Nyika (The Secret of the Savanna)',
    director: 'Khamis Juma',
    year: 2026,
    runtimeMinutes: 114,
    genres: ['Drama', 'Thriller'],
    country: 'Tanzania',
    language: 'Swahili (English Subtitles)',
    aspectRatio: '2.39:1',
    licenseType: 'original',
    licenseNote: 'Neliplay Originals · Swahili Indie Films',
    rentalPrice: 2.99,
    buyPrice: 7.99,
    bundlePrice: 14.99,
    synopsis:
      'In the vast miombo woodlands of southern Tanzania, a local tracker uncovers a forgotten relic while navigating community conflict and wildlife conservation.',
    directorNote:
      'Filmed on location during sunrise mist with local conservation rangers and an original East African acoustic score.',
    posterUrl: '/src/assets/images/poster_siri_ya_nyika_1798497641696.jpg',
    heroUrl: '/src/assets/images/hero_siri_ya_nyika_1798497641157.jpg',
    trailerDuration: '2:18',
    cast: ['Amina Selemani', 'Juma Issa', 'Baraka Mbwana'],
    festivalSelection: 'Official Selection · ZIFF 2026',
    isFlagship: true,
  },
  {
    id: 'dar-es-salaam-nights',
    catalogNumber: 'NP-015',
    title: 'Dar es Salaam Nights',
    director: 'Khamis Juma',
    year: 2025,
    runtimeMinutes: 102,
    genres: ['Neo-Noir', 'Thriller'],
    country: 'Tanzania',
    language: 'Swahili / English',
    aspectRatio: '1.85:1',
    licenseType: 'original',
    licenseNote: 'Neliplay Originals · Swahili Indie Films',
    rentalPrice: 2.99,
    buyPrice: 7.99,
    bundlePrice: 14.99,
    synopsis:
      'Across a rain-soaked night along the Dar es Salaam waterfront, a harbor courier pieces together a missing manifest tied to his older brother’s past.',
    directorNote:
      'Shot naturally under harbor streetlights between Kivukoni and Msasani Bay.',
    posterUrl: '/src/assets/images/poster_dar_nights_1798497642430.jpg',
    trailerDuration: '1:58',
    cast: ['Salim Bakari', 'Neema Mwamba', 'Idris Hassan'],
    festivalSelection: 'Best Cinematography · East Africa Film Week',
  },
  {
    id: 'coastal-echoes',
    catalogNumber: 'NP-014',
    title: 'Coastal Echoes',
    director: 'Farida Khamis',
    year: 2025,
    runtimeMinutes: 96,
    genres: ['Drama', 'Romance'],
    country: 'Zanzibar / Tanzania',
    language: 'Swahili',
    aspectRatio: '1.85:1',
    licenseType: 'original',
    licenseNote: 'Neliplay Originals · Zanzibar Cinema Collective',
    rentalPrice: 2.99,
    buyPrice: 7.99,
    bundlePrice: 14.99,
    synopsis:
      'Before selling their grandfather’s aging wooden dhow outside Stone Town, two siblings spend one monsoon week sailing the coast they left behind.',
    directorNote:
      'Recorded aboard a working 1960s timber dhow during late twilight crossings.',
    posterUrl: '/src/assets/images/poster_coastal_echoes_1798497642607.jpg',
    trailerDuration: '2:05',
    cast: ['Zainab Ali', 'Rashid Omar'],
    festivalSelection: 'Official Selection · Durban 2025',
  },
  {
    id: 'the-glass-salt',
    catalogNumber: 'NP-013',
    title: 'The Glass Salt',
    director: 'Henrik Lindholm',
    year: 2026,
    runtimeMinutes: 118,
    genres: ['Drama', 'Mystery'],
    country: 'Norway / UK',
    language: 'English',
    aspectRatio: '2.39:1',
    licenseType: 'original',
    licenseNote: 'Neliplay Originals International',
    rentalPrice: 2.99,
    buyPrice: 7.99,
    bundlePrice: 14.99,
    synopsis:
      'When a marine archivist returns to her estranged father’s decommissioned lighthouse along the Lofoten coast, three decades of weather logs reveal a quiet disappearance.',
    directorNote:
      'Shot on 35mm over six consecutive twilight weeks without artificial horizon fill.',
    posterUrl: '/src/assets/images/poster_glass_salt_1798495585118.jpg',
    heroUrl: '/src/assets/images/hero_glass_salt_1798495585104.jpg',
    trailerDuration: '2:18',
    cast: ['Ingrid Solberg', 'Thomas Brennan', 'Maren Halvorsen'],
    festivalSelection: 'Official Selection · Rotterdam 2026',
  },
  {
    id: 'low-tide-in-palermo',
    catalogNumber: 'NP-012',
    title: 'Low Tide in Palermo',
    director: 'Matteo Conti',
    year: 2025,
    runtimeMinutes: 112,
    genres: ['Romantic Drama'],
    country: 'Italy',
    language: 'Italian',
    aspectRatio: '1.66:1',
    licenseType: 'original',
    licenseNote: 'Neliplay Originals International',
    rentalPrice: 2.99,
    buyPrice: 7.99,
    bundlePrice: 14.99,
    synopsis:
      'Two former conservatory classmates meet unexpectedly during the closing week of a coastal restoration project in Sicily, testing ten years of silence.',
    directorNote:
      'Filmed during late September golden hour with a single prime lens.',
    posterUrl: '/src/assets/images/poster_palermo_tide_1798495585586.jpg',
    trailerDuration: '2:04',
    cast: ['Elena Ferretti', 'Lorenzo Gallo', 'Chiara Rinaldi'],
    festivalSelection: 'Venice Days Selection 2025',
  },
  {
    id: 'after-the-kiln',
    catalogNumber: 'NP-011',
    title: 'After the Kiln',
    director: 'Mei-Ling Zhou',
    year: 2025,
    runtimeMinutes: 96,
    genres: ['Documentary'],
    country: 'Taiwan / Japan',
    language: 'Mandarin / Japanese',
    aspectRatio: '1.78:1',
    licenseType: 'original',
    licenseNote: 'Neliplay Originals Documentary',
    rentalPrice: 2.99,
    buyPrice: 5.99,
    bundlePrice: 12.99,
    synopsis:
      'An intimate portrait of a third-generation stoneware potter preparing one final firing of a century-old wood kiln before turning over the keys.',
    directorNote:
      'Recorded with ambient contact microphones inside the clay wheel and drying shed.',
    posterUrl: '/src/assets/images/poster_after_kiln_1798495586405.jpg',
    trailerDuration: '1:49',
    cast: ['Master Chen Wu-Lin', 'Sora Takahashi'],
    festivalSelection: 'Best Cinematography · IDFA 2025',
  },
];

export const LICENSED_FILMS: Film[] = [
  {
    id: 'paper-orchards',
    catalogNumber: 'NL-021',
    title: 'Paper Orchards',
    director: 'Kenji Takahashi',
    year: 2024,
    runtimeMinutes: 109,
    genres: ['Family Drama'],
    country: 'Japan',
    language: 'Japanese',
    aspectRatio: '1.85:1',
    licenseType: 'licensed',
    licenseNote: 'Direct Worldwide Digital License · Takahashi Film Works',
    rentalPrice: 2.99,
    buyPrice: 7.99,
    bundlePrice: 14.99,
    synopsis:
      'After selling the family print shop in Kanazawa, two estranged sisters spend a winter sorting decades of unmailed woodblock proofs left inside an old orchard shed.',
    directorNote:
      'Licensed directly from the filmmaker under a transparent 70/30 revenue share.',
    artworkVariant: 'paper_orchards',
    trailerDuration: '2:02',
    cast: ['Haruka Sato', 'Yui Nakamura'],
  },
  {
    id: 'the-ferrymans-daughter',
    catalogNumber: 'NL-019',
    title: 'The Ferryman’s Daughter',
    director: 'Nora Brennan',
    year: 2025,
    runtimeMinutes: 98,
    genres: ['Mystery', 'Drama'],
    country: 'Ireland',
    language: 'English / Irish',
    aspectRatio: '1.66:1',
    licenseType: 'licensed',
    licenseNote: 'Direct Worldwide Digital License · Connemara Pictures',
    rentalPrice: 2.99,
    buyPrice: 7.99,
    bundlePrice: 14.99,
    synopsis:
      'When winter gales isolate a small Aran island harbor for five days, a young ferry mechanic discovers that the last crossing manifest carried one extra passenger.',
    directorNote:
      'Direct creator distribution with full director-approved 4K restoration.',
    artworkVariant: 'ferrymans_daughter',
    trailerDuration: '1:54',
    cast: ['Saoirse Byrne', 'Cormac Doyle'],
  },
  {
    id: 'salt-and-tungsten',
    catalogNumber: 'NL-017',
    title: 'Salt & Tungsten',
    director: 'Tomasz Zielinski',
    year: 2024,
    runtimeMinutes: 115,
    genres: ['Historical Drama'],
    country: 'Poland',
    language: 'Polish',
    aspectRatio: '2.39:1',
    licenseType: 'licensed',
    licenseNote: 'Direct Exclusive Digital License · Vistula Collective',
    rentalPrice: 2.99,
    buyPrice: 7.99,
    bundlePrice: 14.99,
    synopsis:
      'In late-1980s Gdańsk, a theatrical lighting technician smuggles an unscreened student reel past municipal censors inside hollowed stage lanterns.',
    directorNote:
      'Restored from original Super 35mm negatives and licensed directly.',
    artworkVariant: 'salt_tungsten',
    trailerDuration: '2:14',
    cast: ['Marek Nowak', 'Anna Wisniewska'],
  },
  {
    id: 'blue-hour-transit',
    catalogNumber: 'NL-015',
    title: 'Blue Hour Transit',
    director: 'Camille Laurent',
    year: 2025,
    runtimeMinutes: 94,
    genres: ['Anthology', 'Romance'],
    country: 'France',
    language: 'French',
    aspectRatio: '1.85:1',
    licenseType: 'licensed',
    licenseNote: 'Direct Worldwide Digital License · Atelier Laurent',
    rentalPrice: 2.99,
    buyPrice: 7.99,
    bundlePrice: 14.99,
    synopsis:
      'Three intersecting nocturnal encounters aboard the final commuter tram through Marseille between 4:10 and 5:25 AM.',
    directorNote:
      'Available in lossless digital transfer with French and English captions.',
    artworkVariant: 'blue_hour_transit',
    trailerDuration: '1:43',
    cast: ['Léa Marchand', 'Hugo Perrin', 'Salma Haddad'],
  },
];

export const ALL_FILMS: Film[] = [...ORIGINAL_FILMS, ...LICENSED_FILMS];

export const FLAGSHIP_FILM: Film =
  ORIGINAL_FILMS.find((f) => f.id === FLAGSHIP_FILM_ID) ?? ORIGINAL_FILMS[0];

export const STUDIO_PILLARS = [
  {
    index: '01',
    title: '70 / 30 Revenue Split',
    description:
      'Filmmakers keep 70% of every digital rental, purchase, and syndication payout. Neliplay retains 30% to cover delivery, licensing ops, and platform hosting.',
  },
  {
    index: '02',
    title: 'Global Syndication Reach',
    description:
      'Submit once to release on Neliplay Global TVOD and pitch partner networks including Azam TV, Amazon Prime Video Direct, DStv / Maisha Magic, and Zuku TV.',
  },
  {
    index: '03',
    title: 'Direct Wire Payouts',
    description:
      'Viewer payments settle securely via Paddle, and verified creator earnings transfer directly to your bank account in USD, EUR, GBP, or TZS via SWIFT/wire.',
  },
];
