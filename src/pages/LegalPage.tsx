import { useEffect, useState } from 'react';
import {
  LEGAL_BUSINESS_NAME,
  REGISTRATION_NUMBER,
  STUDIO_CONTACT_EMAIL,
  STUDIO_NAME,
} from '../data/films';
import type { LegalDocument, RoutePath } from '../types/film';

interface LegalPageProps {
  document: LegalDocument;
  onNavigate: (route: RoutePath) => void;
}

const LEGAL_NAV: { label: string; route: RoutePath }[] = [
  { label: 'Privacy Policy', route: '/privacy' },
  { label: 'Refund Policy', route: '/refund-policy' },
  { label: 'Terms & Conditions', route: '/terms' },
];

export function LegalPage({ document: doc, onNavigate }: LegalPageProps) {
  const [activeSectionId, setActiveSectionId] = useState(doc.sections[0]?.id ?? '');

  useEffect(() => {
    setActiveSectionId(doc.sections[0]?.id ?? '');
  }, [doc]);

  useEffect(() => {
    const handleScroll = () => {
      const offset = 130;
      let current = doc.sections[0]?.id ?? '';
      for (const section of doc.sections) {
        const el = window.document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = section.id;
        }
      }
      setActiveSectionId(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [doc]);

  return (
    <div className="bg-[#0B0B0D] py-12 text-[#F4F4F5] lg:py-16">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-6 border-b border-white/10 pb-4">
          {LEGAL_NAV.map((item) => {
            const active = item.route === doc.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                className={`text-sm font-medium whitespace-nowrap ${
                  active
                    ? 'text-[#F4F4F5] underline underline-offset-8 decoration-[#E11D74]'
                    : 'text-[#9A9AA2] hover:text-[#F4F4F5]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <header className="mt-10 max-w-3xl border-b border-white/10 pb-8">
          <p className="text-xs font-medium text-[#9A9AA2]">{doc.kicker}</p>
          <h1 className="font-display mt-2 text-4xl font-medium text-[#F4F4F5] sm:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-3 text-xs text-[#6E6E77]">
            {STUDIO_NAME} · Operated by {LEGAL_BUSINESS_NAME} (BRELA Reg. No.{' '}
            {REGISTRATION_NUMBER}) · Effective {doc.effectiveDate} · Updated{' '}
            {doc.lastUpdated}
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-[#C4C4CC]">
            {doc.intro}
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24">
              <p className="text-xs font-semibold text-[#F4F4F5]">Contents</p>
              <nav aria-label="Document sections" className="mt-3 space-y-2">
                {doc.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      window.document
                        .getElementById(section.id)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className={`block text-xs leading-snug ${
                      activeSectionId === section.id
                        ? 'font-medium text-[#F4F4F5]'
                        : 'text-[#6E6E77] hover:text-[#C4C4CC]'
                    }`}
                  >
                    {section.heading}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <article className="max-w-3xl space-y-10 lg:col-span-9">
            {doc.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="font-display text-2xl font-medium text-[#F4F4F5] sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3.5 text-[15px] leading-[1.75] text-[#C4C4CC]">
                  {section.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-[1.68] text-[#C4C4CC]">
                    {section.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
                {section.callout && (
                  <div className="mt-5 rounded-[3px] border border-white/12 bg-[#121215] p-5">
                    <p className="text-xs font-semibold text-[#F4F4F5]">
                      {section.callout.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9A9AA2]">
                      {section.callout.body}
                    </p>
                  </div>
                )}
              </section>
            ))}

            <div className="border-t border-white/10 pt-6 text-sm text-[#9A9AA2]">
              Contact {LEGAL_BUSINESS_NAME} ({STUDIO_NAME}):{' '}
              <a
                href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                className="text-[#F4F4F5] underline underline-offset-4 hover:text-[#E11D74]"
              >
                {STUDIO_CONTACT_EMAIL}
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
