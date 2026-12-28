import { STUDIO_CONTACT_EMAIL, STUDIO_NAME } from '../data/films';
import type { RoutePath } from '../types/film';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
}

const FOOTER_LINKS: { label: string; route: RoutePath }[] = [
  { label: 'Catalog', route: '/' },
  { label: 'Pricing', route: '/pricing' },
  { label: 'Privacy Policy', route: '/privacy' },
  { label: 'Refund Policy', route: '/refund-policy' },
  { label: 'Terms & Conditions', route: '/terms' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#F2EFE9]/10 bg-[#0A0A0B]">
      <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-display text-2xl font-medium tracking-tight text-[#F2EFE9]"
            >
              {STUDIO_NAME}
            </a>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#9A968D]">
              An independent film production and direct digital distribution house.
              Every release is an original production or licensed directly from the
              filmmaker and copyright holder.
            </p>
            <p className="mt-5 text-sm text-[#F2EFE9]/85">
              Contact:{' '}
              <a
                href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                className="text-[#C8A45D] underline-offset-4 transition-colors hover:text-[#D8B773] hover:underline"
              >
                {STUDIO_CONTACT_EMAIL}
              </a>
            </p>
          </div>

          <div className="md:col-span-4 md:col-start-7">
            <h3 className="text-xs font-semibold tracking-wider text-[#F2EFE9]/75">
              Pages & Legal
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
                    className="text-sm text-[#9A968D] transition-colors hover:text-[#F2EFE9]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-[#F2EFE9]/75">
              Billing
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#9A968D]">
              Payments are securely processed by Paddle as our Merchant of Record.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#F2EFE9]/8 pt-7 text-xs text-[#9A968D] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {STUDIO_NAME}. All rights reserved.</p>
          <p className="text-[#9A968D]/85">
            Personal, non-commercial viewing licenses worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
