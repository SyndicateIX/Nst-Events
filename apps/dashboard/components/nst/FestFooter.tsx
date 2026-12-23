'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { NstPixelLogo } from './PixelArt';
import { FEST_CONFIG } from './data';
import { DevClubCreditsModal } from '../brand/DevClubCreditsModal';

interface FestFooterProps {
  onNotice?: (msg: string) => void;
}

export function FestFooter({ onNotice }: FestFooterProps) {
  const [isCreditsOpen, setIsCreditsOpen] = useState(false);

  const handleMerchClick = () => {
    onNotice?.('Official fest merch drop is coming soon — stay tuned!');
  };

  return (
    <>
      <footer className="relative bg-[#040A1E] text-[#94A3B8]">
        <div className="mx-auto max-w-[1360px] px-4 pt-16 pb-10 sm:px-6 lg:px-10 lg:pt-20">
          {/* Top Brand Lockup */}
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Link href="/" className="inline-flex items-center gap-3.5">
                <NstPixelLogo className="h-10 w-10" />
                <span className="font-pixel-display text-4xl leading-none tracking-wider text-[#F8FAFC] sm:text-5xl">
                  {FEST_CONFIG.name}
                </span>
              </Link>
              <p className="font-editorial mt-5 text-xs font-bold uppercase tracking-[0.26em] text-[#B6FF33]">
                {FEST_CONFIG.tagline}
              </p>
              <p className="font-editorial mt-2 text-sm text-[#94A3B8]">
                {FEST_CONFIG.institution}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="/login" className="nst-btn-outline-nav px-5 py-2.5 text-[11px]">
                STUDENT SIGN IN
              </Link>
              <button
                type="button"
                onClick={() => setIsCreditsOpen(true)}
                className="font-editorial cursor-pointer border border-white/15 bg-transparent px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94A3B8] transition-colors hover:border-[#38BDF8] hover:text-[#F8FAFC]"
              >
                BUILD CREDITS
              </button>
            </div>
          </div>

          {/* Bottom Thin Hairline Divider + Compact Uppercase Links */}
          <div className="mt-14 border-t border-white/12 pt-7">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <nav
                aria-label="Footer"
                className="flex flex-wrap items-center gap-x-6 gap-y-3 font-editorial text-[11px] font-semibold uppercase tracking-[0.16em]"
              >
                <Link href="/student/campus/discover" className="nst-link-footer transition-colors">
                  EVENTS
                </Link>
                <Link href="/#pro-shows" className="nst-link-footer transition-colors">
                  SCHEDULE
                </Link>
                <Link href="/#campus" className="nst-link-footer transition-colors">
                  MAP
                </Link>
                <Link href="/#passes" className="nst-link-footer transition-colors">
                  PASSES
                </Link>
                <button
                  type="button"
                  onClick={handleMerchClick}
                  className="nst-link-footer cursor-pointer border-0 bg-transparent p-0 font-editorial text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  MERCH
                </button>
                <Link href="/students" className="nst-link-footer transition-colors">
                  LEADERBOARD
                </Link>
                <Link href="/#pro-shows" className="nst-link-footer transition-colors">
                  PRO-SHOWS
                </Link>
                <Link href="/#faq" className="nst-link-footer transition-colors">
                  FAQ
                </Link>
                <a
                  href={`mailto:${FEST_CONFIG.contactEmail}`}
                  className="nst-link-footer transition-colors"
                >
                  CONTACT
                </a>
                <Link href="/privacy-policy" className="nst-link-footer transition-colors">
                  PRIVACY
                </Link>
              </nav>

              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                © 2026 NST SDC · ADYPU PUNE
              </p>
            </div>
          </div>
        </div>
      </footer>

      <DevClubCreditsModal isOpen={isCreditsOpen} onClose={() => setIsCreditsOpen(false)} />
    </>
  );
}
