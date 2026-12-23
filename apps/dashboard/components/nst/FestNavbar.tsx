'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import { FourPointPixelStar, NstPixelLogo } from './PixelArt';
import { FEST_CONFIG } from './data';

interface FestNavbarProps {
  scrolled?: boolean;
  onNotice?: (msg: string) => void;
}

const MORE_MENU_ITEMS = [
  { label: 'Campus Guide', href: '/#campus' },
  { label: 'Passes', href: '/#passes' },
  { label: 'Pro-Show Nights', href: '/#pro-shows' },
  { label: 'Campus Clubs', href: '/student/campus/clubs' },
  { label: 'Projects Showcase', href: '/projects' },
  { label: 'Student Directory', href: '/students' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];

export function FestNavbar({ scrolled = false, onNotice }: FestNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  const handleMerchClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    setMoreOpen(false);
    onNotice?.('Official fest merch drop is coming soon — stay tuned!');
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || menuOpen
          ? 'bg-[#040A1E] border-b border-white/14 shadow-[0_12px_36px_-16px_rgba(0,0,0,0.75)]'
          : 'bg-gradient-to-b from-[#0A306B]/28 to-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <div className="mx-auto flex min-h-[72px] max-w-[1440px] items-center justify-between gap-3 px-4 py-3 md:min-h-[80px] md:gap-4 md:px-5 md:py-4 lg:min-h-[84px] lg:gap-6 lg:px-10 lg:py-5">
        {/* Left: Compact on mobile/tablet, larger on desktop */}
        <Link href="/" className="group inline-flex shrink-0 items-center gap-2.5 md:gap-2 lg:gap-3">
          <NstPixelLogo className="h-8 w-8 shrink-0 drop-shadow-[0_3px_10px_rgba(4,10,30,0.55)] transition-transform duration-200 group-hover:scale-105 lg:h-9 lg:w-9" />
          <div className="flex flex-col leading-none">
            <span className="inline-flex items-center gap-1 lg:gap-1.5">
              <span
                className="font-editorial whitespace-nowrap text-base font-extrabold uppercase tracking-[0.06em] text-[#FFFDF5] md:text-sm lg:text-lg xl:text-xl xl:tracking-[0.08em]"
                style={{
                  textShadow: '0 2px 10px rgba(4, 15, 40, 0.55)',
                }}
              >
                {FEST_CONFIG.name}
              </span>
              <FourPointPixelStar className="h-2.5 w-2.5 shrink-0 drop-shadow-[0_0_6px_rgba(182,255,51,0.7)] lg:h-3 lg:w-3" fill="#B6FF33" />
            </span>
            <span
              className={`font-editorial mt-0.5 text-[9px] font-bold uppercase tracking-[0.24em] transition-colors duration-300 lg:mt-1 lg:text-[10px] lg:tracking-[0.26em] ${
                scrolled ? 'text-[#38BDF8]' : 'text-white/90 drop-shadow-[0_1px_6px_rgba(4,10,30,0.55)]'
              }`}
            >
              PUNE
            </span>
          </div>
        </Link>

        {/* Center: Shown from tablet (768px) with compact spacing so nothing wraps */}
        <nav aria-label="Primary" className="hidden items-center gap-4 md:flex lg:gap-7 xl:gap-9">
          <Link
            href="/student/campus/discover"
            className={`nst-nav-link nst-underline-draw whitespace-nowrap py-1.5 text-xs lg:text-sm ${!scrolled ? 'nst-nav-link-hero' : ''}`}
          >
            EVENTS
          </Link>
          <Link
            href="/#pro-shows"
            className={`nst-nav-link nst-underline-draw whitespace-nowrap py-1.5 text-xs lg:text-sm ${!scrolled ? 'nst-nav-link-hero' : ''}`}
          >
            SCHEDULE
          </Link>
          <Link
            href="/student/events"
            className={`nst-nav-link nst-underline-draw whitespace-nowrap py-1.5 text-xs lg:text-sm ${!scrolled ? 'nst-nav-link-hero' : ''}`}
          >
            PASSES
          </Link>
          <button
            type="button"
            onClick={handleMerchClick}
            className={`nst-nav-link nst-underline-draw whitespace-nowrap py-1.5 text-xs lg:text-sm cursor-pointer bg-transparent border-0 ${!scrolled ? 'nst-nav-link-hero' : ''}`}
          >
            MERCH
          </button>

          {/* MORE Dropdown */}
          <div ref={moreRef} className="relative">
            <button
              type="button"
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              onClick={() => setMoreOpen((v) => !v)}
              className={`nst-nav-link inline-flex items-center gap-1 whitespace-nowrap py-1.5 text-xs lg:text-sm cursor-pointer bg-transparent border-0 ${!scrolled ? 'nst-nav-link-hero' : ''}`}
            >
              MORE
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 lg:h-4 lg:w-4 ${
                  moreOpen ? 'rotate-180 text-[#B6FF33]' : ''
                }`}
              />
            </button>

            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-3 w-56 border border-white/15 bg-[#0B1736]/98 py-2 backdrop-blur-md shadow-[0_20px_48px_-16px_rgba(0,0,0,0.75)]"
              >
                {MORE_MENU_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setMoreOpen(false)}
                    className="block px-4 py-2.5 font-editorial text-xs font-semibold uppercase tracking-[0.12em] text-[#CBD5E1] transition-colors hover:bg-white/6 hover:text-[#B6FF33]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right: Outlined over Hero -> Solid Lime on scroll (tablet/desktop); 44×44 hamburger on mobile */}
        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href="/login"
            className={`hidden whitespace-nowrap md:inline-flex md:px-4 md:py-2 md:text-xs lg:px-6 lg:py-2.5 lg:text-sm font-bold ${
              scrolled ? 'nst-btn-primary' : 'nst-btn-hero-nav'
            }`}
          >
            REGISTER
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="fest-mobile-menu"
            className={`inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center border-2 text-[#F8FAFC] md:hidden cursor-pointer transition-colors ${
              scrolled || menuOpen
                ? 'border-white/30 bg-[#0B1736]'
                : 'border-white/85 bg-[#061D3D]/40 backdrop-blur-sm'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Slide-Down Mobile Drawer (< 768px) */}
      <div
        id="fest-mobile-menu"
        className="fest-accordion-panel md:hidden"
        data-open={menuOpen ? 'true' : 'false'}
        aria-hidden={!menuOpen}
      >
        <div className="fest-accordion-inner border-t border-white/12 bg-[#040A1E]">
          <nav aria-label="Mobile" className="flex flex-col gap-1 px-5 py-5">
            <Link
              href="/student/campus/discover"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="nst-nav-link min-h-[44px] py-2.5 text-sm"
            >
              EVENTS
            </Link>
            <Link
              href="/#pro-shows"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="nst-nav-link min-h-[44px] py-2.5 text-sm"
            >
              SCHEDULE
            </Link>
            <Link
              href="/student/events"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="nst-nav-link min-h-[44px] py-2.5 text-sm"
            >
              PASSES
            </Link>
            <button
              type="button"
              onClick={handleMerchClick}
              tabIndex={menuOpen ? 0 : -1}
              className="nst-nav-link min-h-[44px] py-2.5 text-left text-sm bg-transparent border-0 cursor-pointer"
            >
              MERCH
            </button>
            <div className="my-2 h-px bg-white/12" />
            <span className="font-editorial mb-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#64748B]">
              MORE
            </span>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {MORE_MENU_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                  className="inline-flex min-h-[40px] items-center font-editorial text-xs font-medium uppercase tracking-[0.12em] text-[#CBD5E1] hover:text-[#B6FF33]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="nst-btn-primary mt-4 min-h-[48px] w-full py-3 text-sm font-extrabold tracking-widest"
            >
              REGISTER
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
