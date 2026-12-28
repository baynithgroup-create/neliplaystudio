import { useEffect, useState } from 'react';
import { STUDIO_CONTACT_EMAIL } from '../data/films';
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
      const offset = 150;
      let current = doc.sections[0]?.id ?? '';
      for (const section of doc.sections) {
        const el = window.document.getElementById(section.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = section.id;
          }
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [doc]);

  return (
    <div className="bg-[#0A0A0B] pt-28 pb-24 text-[#F2EFE9] lg:pt-32">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-10">
        {/* Legal switcher bar */}
        <div className="flex flex-wrap items-center gap-6 border-b border-[#F2EFE9]/10 pb-4">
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
                className={`relative pb-1 text-sm font-medium whitespace-nowrap transition-colors ${
                  active ? 'text-[#C8A45D]' : 'text-[#9A968D] hover:text-[#F2EFE9]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Document Header */}
        <header className="mt-10 max-w-3xl border-b border-[#F2EFE9]/10 pb-8">
          <p className="text-xs font-medium tracking-wide text-[#C8A45D]">
            {doc.kicker}
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.5rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-tight text-[#F2EFE9]">
            {doc.title}
          </h1>
          <p className="mt-3 text-xs text-[#9A968D]">
            Effective date: {doc.effectiveDate} · Last updated: {doc.lastUpdated}
          </p>
          <p className="mt-6 text-base leading-relaxed text-[#F2EFE9]/82">
            {doc.intro}
          </p>
        </header>

        {/* Body + Sticky Contents */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
              <p className="text-xs font-semibold tracking-wider text-[#F2EFE9]/75">
                On this page
              </p>
              <nav aria-label="Document sections" className="mt-4 space-y-2.5">
                {doc.sections.map((section) => {
                  const active = activeSectionId === section.id;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const target = window.document.getElementById(section.id);
                        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className={`block text-xs leading-snug transition-colors ${
                        active
                          ? 'font-medium text-[#C8A45D]'
                          : 'text-[#9A968D] hover:text-[#F2EFE9]'
                      }`}
                    >
                      {section.heading}
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          <article className="max-w-3xl space-y-11 lg:col-span-9">
            {doc.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="font-display text-2xl font-medium text-[#F2EFE9] sm:text-3xl">
                  {section.heading}
                </h2>

                <div className="mt-4 space-y-4 text-[15px] leading-[1.75] text-[#F2EFE9]/80">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 text-[15px] leading-[1.68] text-[#F2EFE9]/80">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#C8A45D]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div className="mt-6 rounded-sm border border-[#F2EFE9]/12 bg-[#121215] p-5">
                    <p className="text-xs font-semibold tracking-wide text-[#C8A45D]">
                      {section.callout.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#F2EFE9]/82">
                      {section.callout.body}
                    </p>
                  </div>
                )}
              </section>
            ))}

            <div className="border-t border-[#F2EFE9]/10 pt-8 text-sm leading-relaxed text-[#9A968D]">
              Questions regarding this document? Reach our team at{' '}
              <a
                href={`mailto:${STUDIO_CONTACT_EMAIL}`}
                className="text-[#C8A45D] underline-offset-4 hover:underline"
              >
                {STUDIO_CONTACT_EMAIL}
              </a>
              .
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
