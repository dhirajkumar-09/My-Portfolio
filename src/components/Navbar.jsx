import { useCallback, useEffect, useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';
import StarMapDrawer from './StarMapDrawer';
import { portfolioData } from '../data/portfolio';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [starMapOpen, setStarMapOpen] = useState(false);
  const [activeId, setActiveId] = useState('launch');

  useEffect(() => {
    let intersectionObserver = null;

    const observeSections = () => {
      const sections = portfolioData.navLinks
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      if (sections.length === 0) return false;

      intersectionObserver?.disconnect();
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target?.id) {
            setActiveId(visible[0].target.id);
          }
        },
        {
          rootMargin: '-32% 0px -48% 0px',
          threshold: [0.1, 0.25, 0.5],
        }
      );

      sections.forEach((section) => intersectionObserver.observe(section));
      return sections.length === portfolioData.navLinks.length;
    };

    observeSections();

    const mainEl = document.getElementById('main-content');
    const mutationObserver = mainEl
      ? new MutationObserver(() => {
          observeSections();
        })
      : null;

    mutationObserver?.observe(mainEl, { childList: true, subtree: false });

    return () => {
      mutationObserver?.disconnect();
      intersectionObserver?.disconnect();
    };
  }, []);

  const jumpToSector = useCallback((sectorId) => {
    setStarMapOpen(false);
    setMobileOpen(false);
    const el = document.getElementById(sectorId);
    if (el) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setStarMapOpen(false);
        return;
      }

      const tag = event.target?.tagName;
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        event.target?.isContentEditable
      ) {
        return;
      }

      // Skip shortcuts if LaunchIntro modal is open
      if (document.querySelector('[role="dialog"][aria-label*="launch intro" i]')) {
        return;
      }

      if (event.key.toLowerCase() === 'm') {
        setStarMapOpen((prev) => !prev);
        return;
      }

      const num = Number.parseInt(event.key, 10);
      if (num >= 1 && num <= portfolioData.navLinks.length) {
        const target = portfolioData.navLinks[num - 1];
        if (target) jumpToSector(target.id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [jumpToSector]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#050510]/80 backdrop-blur-xl">
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-[#19BFFF]/45 to-transparent"
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#19BFFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050510]"
        >
          Skip to main content
        </a>

        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6"
        >
          <a
            href="#launch"
            className="group flex shrink-0 items-center gap-2.5 text-white transition hover:opacity-90"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#19BFFF]/45 bg-gradient-to-br from-[#792BFF]/30 to-[#19BFFF]/15 shadow-[0_0_18px_rgba(121,43,255,0.45)]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="5" fill="#19BFFF" />
                <ellipse
                  cx="12"
                  cy="12"
                  rx="10"
                  ry="3.5"
                  transform="rotate(-24 12 12)"
                  stroke="#D65BFF"
                  strokeWidth="1.6"
                />
              </svg>
            </span>
            <span className="font-sans text-sm font-bold tracking-tight">
              {portfolioData.meta.shortName}
            </span>
          </a>

          {/* Desktop floating glass capsule */}
          <ul className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] p-1 lg:flex">
            {portfolioData.navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition xl:px-3.5 ${
                      isActive
                        ? 'border border-[#19BFFF]/45 bg-gradient-to-r from-[#792BFF]/35 to-[#19BFFF]/20 text-white shadow-[0_0_16px_rgba(25,191,255,0.22)]'
                        : 'border border-transparent text-[#B8C0E0] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            {/* Star Map HUD Drawer Toggle */}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setStarMapOpen((prev) => !prev);
              }}
              aria-expanded={starMapOpen}
              aria-controls="star-map-drawer"
              aria-label={starMapOpen ? 'Close Star Map' : 'Open Star Map'}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#19BFFF]/35 bg-[#0A0E26]/90 px-3 py-1.5 text-xs font-semibold text-[#DDF4FF] transition hover:border-[#19BFFF] hover:bg-[#19BFFF]/15"
            >
              <Compass className="h-3.5 w-3.5 text-[#19BFFF]" aria-hidden="true" />
              <span className="hidden sm:inline">Star Map</span>
            </button>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] p-2 text-white transition hover:border-[#19BFFF] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-menu"
            className="border-t border-white/10 bg-[#050510]/95 lg:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {portfolioData.navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'border border-[#19BFFF]/45 bg-gradient-to-r from-[#792BFF]/30 to-[#19BFFF]/15 text-white'
                          : 'text-[#B8C0E0] hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </header>

      <StarMapDrawer
        isOpen={starMapOpen}
        activeId={activeId}
        onClose={() => setStarMapOpen(false)}
        onSelectSector={jumpToSector}
      />
    </>
  );
}
