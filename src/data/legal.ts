import type { LegalDocument } from '../types/film';
import {
  LEGAL_BUSINESS_NAME,
  REGISTRATION_NUMBER,
  STUDIO_ADDRESS,
  STUDIO_CONTACT_EMAIL,
  STUDIO_NAME,
  STUDIO_PHONE,
  STUDIO_PO_BOX,
} from './films';

const ENTITY_LINE = `${STUDIO_NAME}, operated by ${LEGAL_BUSINESS_NAME} (BRELA Business Registration No. ${REGISTRATION_NUMBER}, Tanzania)`;

export const PRIVACY_DOCUMENT: LegalDocument = {
  route: '/privacy',
  kicker: 'Legal Documentation',
  title: 'Privacy Policy',
  effectiveDate: 'September 3, 2026',
  lastUpdated: 'December 28, 2026',
  intro: `This Privacy Policy explains how ${ENTITY_LINE} (“we,” “our,” or “us”) collects, uses, stores, and protects personal information when you browse our website, preview trailers, or purchase and rent digital films worldwide.`,
  sections: [
    {
      id: 'data-we-collect',
      heading: '1. Data We Collect',
      paragraphs: [
        'We collect only the minimum information required to deliver your digital films, respond to support inquiries, and keep our screening platform reliable and secure.',
      ],
      bullets: [
        'Account & Contact Details: Your email address and optional display name when you complete a purchase, request a screening link, or contact customer support.',
        'Transaction Metadata: Order reference ID, film title purchased or rented, license tier, purchase currency, country for tax compliance, and timestamp. We never collect or store full credit card numbers or banking credentials.',
        'Playback & Device Signals: Basic technical details such as browser type, operating system, screen resolution, and playback error logs used to verify streaming quality and prevent unauthorized sharing.',
        `Support Correspondence: Messages and attachments you send to us at ${STUDIO_CONTACT_EMAIL}.`,
      ],
    },
    {
      id: 'how-we-use-information',
      heading: '2. How We Use Information',
      paragraphs: [
        'We process your personal data strictly on clear operational and legal grounds:',
      ],
      bullets: [
        'Delivering purchased digital films, 48-hour rental viewing links, and downloadable Collector’s Edition supplements.',
        'Verifying license status, managing expiration windows for digital rentals, and preventing duplicate or fraudulent orders.',
        'Responding to refund inquiries, playback troubleshooting requests, and filmmaker licensing questions.',
        'Complying with tax, accounting, and consumer-protection obligations across the jurisdictions we serve.',
        'Improving website performance and film discovery without selling personal profiles to third-party advertisers.',
      ],
    },
    {
      id: 'payment-processing',
      heading: '3. Payment Processing & Third Parties',
      paragraphs: [
        'Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries related to billing, invoices, and handles returns.',
        'When you click “Proceed to Checkout,” Paddle collects payment details, billing address, and tax residency information directly under Paddle’s own Privacy Policy and PCI-DSS Level 1 security standards. Paddle shares only non-sensitive order fulfillment data with us (such as your email address, purchased product ID, and payment status) so we can grant immediate digital access.',
      ],
      callout: {
        title: 'Merchant of Record Notice',
        body: `Paddle acts as the authorized online reseller and payment processor for ${STUDIO_NAME} (${LEGAL_BUSINESS_NAME}, Reg. No. ${REGISTRATION_NUMBER}). Your card statement reflects Paddle as the billing entity, and payment credentials never pass through our servers.`,
      },
      bullets: [
        'Content Delivery & Video Hosting: Encrypted CDN providers serving trailer streams, master film files, and subtitle tracks.',
        'Transactional Email Providers: Used strictly to send purchase confirmations, viewing links, and support replies.',
        'We do not sell, rent, or trade your personal data to data brokers or advertising networks.',
      ],
    },
    {
      id: 'cookies',
      heading: '4. Cookies & Similar Technologies',
      paragraphs: [
        'We use strictly necessary browser storage and lightweight cookies to keep navigation smooth, remember your selected audio/subtitle preferences, maintain session security, and support Paddle’s checkout overlay and fraud prevention checks.',
        'You can adjust or disable non-essential cookies through your browser settings at any time. Disabling essential cookies may affect checkout completion or playback preference retention.',
      ],
    },
    {
      id: 'data-security',
      heading: '5. Data Security & Retention',
      paragraphs: [
        'All traffic between your device and our website is encrypted via HTTPS/TLS. Access to operational records is restricted to authorized personnel on a need-to-know basis, protected by strong authentication controls.',
        'We retain order and tax records for the duration required by applicable financial laws (typically 7 years). Support correspondence is retained for up to 24 months after resolution unless you request earlier deletion.',
      ],
    },
    {
      id: 'user-rights',
      heading: '6. User Rights',
      paragraphs: [
        'Depending on your location (including under the GDPR, UK GDPR, Tanzania Personal Data Protection Act, and CCPA/CPRA), you may exercise the following rights regarding your personal information:',
      ],
      bullets: [
        'Right of Access: Request a copy of the personal data we hold about you.',
        'Right to Rectification: Ask us to correct inaccurate or incomplete contact details.',
        'Right to Erasure: Request deletion of your personal data where no legal retention obligation applies.',
        'Right to Restriction & Objection: Object to or restrict certain processing activities.',
        'Right to Data Portability: Receive your personal data in a structured, commonly used format.',
      ],
    },
    {
      id: 'contact',
      heading: '7. Registered Business & Contact Information',
      paragraphs: [
        `${STUDIO_NAME} is operated by ${LEGAL_BUSINESS_NAME}, duly registered under The Business Names Act (Cap 213) of the United Republic of Tanzania with BRELA Registration No. ${REGISTRATION_NUMBER}.`,
        `Principal Place of Business: ${STUDIO_ADDRESS} (${STUDIO_PO_BOX}). Email: ${STUDIO_CONTACT_EMAIL} · Phone: ${STUDIO_PHONE}. We aim to acknowledge every privacy request within 2 business days and resolve verified requests within 30 days.`,
      ],
    },
  ],
};

export const REFUND_DOCUMENT: LegalDocument = {
  route: '/refund-policy',
  kicker: 'Consumer Protection',
  title: 'Refund Policy',
  effectiveDate: 'September 3, 2026',
  lastUpdated: 'December 28, 2026',
  intro: `At ${ENTITY_LINE}, we want every screening experience to meet theatrical standards. Because digital films and downloadable bundles are delivered electronically, this policy outlines fair, transparent eligibility rules tailored for direct digital goods and Merchant of Record purchases.`,
  sections: [
    {
      id: 'eligibility',
      heading: '1. 14-Day Refund Eligibility',
      paragraphs: [
        'You are eligible for a full refund within 14 calendar days of your original purchase date under any of the following conditions:',
      ],
      bullets: [
        'Technical Defects: The film fails to stream, suffers persistent audio/video corruption, or missing required subtitle tracks that our support team cannot resolve within 48 hours of being notified.',
        'Duplicate Charges: You were accidentally billed more than once for the same film and license tier.',
        'Accidental Unconsumed Purchase: You purchased the wrong title or tier by mistake, and the film has not yet been streamed (past the free trailer) or downloaded.',
        'Statutory Consumer Rights: Any mandatory cooling-off or statutory refund right guaranteed by consumer protection law in your country of residence.',
      ],
    },
    {
      id: 'non-refundable',
      heading: '2. Situations Not Eligible for Refund',
      paragraphs: [
        'To protect independent filmmakers and prevent unauthorized copying of digital masters, refunds generally cannot be issued once a film or digital supplement has been substantially consumed, unless a technical defect applies:',
      ],
      bullets: [
        'Completed rentals or permanent purchases where the feature film has already been streamed or the DRM-free MP4 file has been downloaded.',
        'Requests submitted more than 14 calendar days after the transaction date (except where required by applicable law).',
        'Playback issues caused solely by unsupported hardware, outdated browser software, or insufficient local internet bandwidth where our test streams function normally.',
        'Subjective dissatisfaction with artistic style, pacing, or narrative content after watching the film.',
      ],
    },
    {
      id: 'how-to-request',
      heading: '3. How to Request a Refund',
      paragraphs: [
        'You may request a refund using either of the two convenient channels below:',
      ],
      bullets: [
        `Email Studio Support: Write to ${STUDIO_CONTACT_EMAIL} (or call ${STUDIO_PHONE}) with your order number, email address used at checkout, film title, and a brief description of the issue.`,
        'Request via Paddle Buyer Support: Because Paddle.com acts as our Merchant of Record, you can also submit a refund or billing inquiry directly through the order receipt email sent by Paddle or via Paddle’s buyer support portal.',
      ],
      callout: {
        title: 'Faster Resolution Tip',
        body: 'Include your Paddle Order ID (found at the top of your confirmation receipt) so we can verify your transaction status without delay.',
      },
    },
    {
      id: 'processing-timelines',
      heading: '4. Processing Timelines',
      paragraphs: [
        'Our support team reviews refund requests within 2 business days of receipt. Once approved, refunds are issued immediately through Paddle back to your original payment method.',
      ],
      bullets: [
        'Review & Approval: Within 2 business days.',
        'Credit & Debit Cards: Typically 5 to 10 business days to appear on your statement, depending on your issuing bank.',
        'PayPal & Digital Wallets: Usually within 1 to 3 business days after approval.',
      ],
    },
    {
      id: 'revocation',
      heading: '5. Access Following Refund',
      paragraphs: [
        'When a refund is completed, streaming access and download links associated with that specific order reference are deactivated. Please delete any locally cached temporary rental files related to the refunded transaction.',
        `If you have any questions about an existing charge or refund status, please contact ${LEGAL_BUSINESS_NAME} (${STUDIO_NAME}) at ${STUDIO_CONTACT_EMAIL}.`,
      ],
    },
  ],
};

export const TERMS_DOCUMENT: LegalDocument = {
  route: '/terms',
  kicker: 'Terms of Service',
  title: 'Terms & Conditions',
  effectiveDate: 'September 3, 2026',
  lastUpdated: 'December 28, 2026',
  intro: `Welcome to ${ENTITY_LINE}. By accessing this website, viewing trailers, or purchasing/renting any digital motion picture or supplementary publication, you agree to be bound by the following Terms & Conditions.`,
  sections: [
    {
      id: 'acceptance',
      heading: '1. Acceptance of Terms',
      paragraphs: [
        `These Terms & Conditions govern your access to and use of the ${STUDIO_NAME} website and digital film storefront operated by ${LEGAL_BUSINESS_NAME}. If you do not agree to these terms, please refrain from accessing the service or completing a purchase.`,
        'We may update these Terms periodically to reflect catalog expansions, legal updates, or platform improvements. Continued use after an update constitutes acceptance of the revised Terms.',
      ],
    },
    {
      id: 'license-grant',
      heading: '2. Digital License Grant',
      paragraphs: [
        'When you complete a purchase or rental, you are acquiring a limited, non-exclusive, non-transferable, revocable license to view the digital film solely for your personal, private, non-commercial entertainment.',
      ],
      bullets: [
        '48-Hour Digital Rental: Grants streaming access for 48 consecutive hours once initial playback begins, within a 30-day start window from purchase.',
        'Permanent Digital Ownership: Grants ongoing streaming access and permission to download a personal archival copy for playback on your own private devices.',
        'Collector’s Digital Bundle: Extends the Permanent Digital Ownership license to include personal reading/viewing of accompanying scripts, essays, commentary tracks, and behind-the-scenes featurettes.',
        'No Public Exhibition: These consumer licenses do not authorize classroom screenings, café/cinema exhibitions, festival play, or ticketed events. Institutional licenses must be arranged directly in writing.',
      ],
    },
    {
      id: 'intellectual-property',
      heading: '3. Intellectual Property & Copyright Ownership',
      paragraphs: [
        `All original motion pictures, trailers, photography, screenplays, scores, sound recordings, artwork, and editorial copy marked as ${STUDIO_NAME} are the exclusive intellectual property of ${LEGAL_BUSINESS_NAME} (${STUDIO_NAME}) and its creative contributors, protected by international copyright law.`,
        'All films presented within the Licensed Indie Collection are distributed under signed, direct licensing agreements entered into with verified copyright holders, independent directors, or authorized production companies. No ownership rights or copyright title transfer to the purchaser.',
      ],
    },
    {
      id: 'pricing-payments',
      heading: '4. Pricing & Payments',
      paragraphs: [
        'Displayed prices are listed in US Dollars ($ USD) unless local currency conversion is automatically applied at checkout. Applicable sales tax, VAT, or GST is calculated transparently prior to order confirmation based on your billing location.',
        'Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns. By completing a checkout transaction, you also agree to Paddle’s applicable buyer terms.',
      ],
      callout: {
        title: 'Direct One-Time Purchases',
        body: 'All digital rentals, permanent ownership editions, and bundles are billed once per transaction. There are no automatic renewals or hidden subscription commitments.',
      },
    },
    {
      id: 'prohibited-uses',
      heading: '5. Prohibited Uses',
      paragraphs: [
        'You agree not to engage in any of the following prohibited activities with respect to any film, trailer, script, or site component:',
      ],
      bullets: [
        'Copying, screen-recording, torrenting, uploading, broadcasting, or redistributing any film or bonus material on file-sharing networks, streaming sites, or social platforms.',
        'Bypassing, tampering with, or disabling access controls, streaming URLs, or digital rights safeguards.',
        'Reselling, sublicensing, or renting your personal viewing links or downloaded archival files to third parties.',
        'Using the website in any manner that violates applicable laws, infringes third-party rights, or interferes with server availability.',
      ],
    },
    {
      id: 'liability',
      heading: '6. Limitation of Liability',
      paragraphs: [
        `To the fullest extent permitted by applicable law, ${LEGAL_BUSINESS_NAME} (${STUDIO_NAME}) and its affiliates, licensors, and filmmakers shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of, or inability to access, the website or digital content.`,
        'Our total cumulative liability arising out of any transaction shall not exceed the amount actually paid by you for the specific digital film order giving rise to the claim.',
      ],
    },
    {
      id: 'governing-law',
      heading: '7. Governing Law & Contact Details',
      paragraphs: [
        'These Terms are governed by the laws of the United Republic of Tanzania and applicable international copyright conventions, while preserving any non-waivable statutory consumer protections in your country of residence.',
        `Registered Entity: ${LEGAL_BUSINESS_NAME} (BRELA Reg. No. ${REGISTRATION_NUMBER}) · ${STUDIO_ADDRESS} (${STUDIO_PO_BOX}). Email: ${STUDIO_CONTACT_EMAIL} · Phone: ${STUDIO_PHONE}.`,
      ],
    },
  ],
};
