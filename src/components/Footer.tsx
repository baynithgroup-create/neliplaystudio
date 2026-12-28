import {
  BRAND_ASSETS,
  REGISTERED_ENTITY,
  STUDIO_CONTACT_EMAIL,
  STUDIO_NAME,
} from '../data/films';
import type { RoutePath } from '../types/film';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
}

const FOOTER_LINKS: { label: string; route: RoutePath }[] = [
  { label: 'Catalog', route: '/' },
  { label: 'Filmmaker Studio', route: '/studio' },
  { label: 'Pricing', route: '/pricing' },
  { label: 'Privacy Policy', route: '/privacy' },
  { label: 'Refund Policy', route: '/refund-policy' },
  { label: 'Terms & Conditions', route: '/terms' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#0B0B0D]">
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2.5"
            >
              <img
                src={BRAND_ASSETS.iconUrl}
                alt="Neliplay Originals"
                className="h-8 w-8 object-contain"
              />
              <span className="text-base font-semibold tracking-tight text-[#F4F4F5]">
                {STUDIO_NAME}
              </span>
            </a>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9A9AA2]">
              An independent film distribution platform where creators and studios publish
              original cinema and sell directly to viewers worldwide.
            </p>

            <div className="mt-5 space-y-1 text-xs leading-relaxed text-[#9A9AA2]">
              <p className="text-[#F4F4F5]">
                {REGISTERED_ENTITY.legalName} · BRELA Reg. No.{' '}
                <span className="tabular-nums">{REGISTERED_ENTITY.registrationNumber}</span>
              </p>
              <p>
                {REGISTERED_ENTITY.address} ({REGISTERED_ENTITY.poBox})
              </p>
              <p className="pt-1">
                <a
                  href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                  className="text-[#F4F4F5] underline underline-offset-4 hover:text-[#E11D74]"
                >
                  {STUDIO_CONTACT_EMAIL}
                </a>
                <span className="mx-2 text-white/25">·</span>
                <span className="tabular-nums">{REGISTERED_ENTITY.phone}</span>
              </p>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-xs font-semibold tracking-wide text-[#F4F4F5]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route);
                    }}
                    className="text-sm text-[#9A9AA2] transition-colors hover:text-[#F4F4F5]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#F4F4F5]">
              Payments &amp; Payouts
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#9A9AA2]">
              Viewer purchases are processed securely by Paddle (Merchant of Record).
              Filmmaker royalties are paid via international wire transfer.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/8 pt-6 text-xs text-[#6E6E77] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {REGISTERED_ENTITY.legalName} ({STUDIO_NAME}).
            All rights reserved.
          </p>
          <p>Registered under The Business Names Act (Cap 213), Tanzania.</p>
        </div>
      </div>
    </footer>
  );
}
