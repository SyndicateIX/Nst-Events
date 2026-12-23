'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { NstPixelLogo, PixelVoxelDivider } from '../nst/PixelArt';
import { FEST_CONFIG } from '../nst/data';
import { DevClubCreditsModal } from './DevClubCreditsModal';
import {
  DEV_CLUB_GITHUB_URL,
  DEV_CLUB_CONTRIBUTORS_URL,
  DEV_CLUB_PROJECT_LEAD_URL,
  DASHBOARD_APP_VERSION,
} from '../../lib/brand-config';

export function StudentFooter() {
  const [isCreditsOpen, setIsCreditsOpen] = useState(false);

  return (
    <>
      <div className="mt-auto w-full">
        <PixelVoxelDivider from="transparent" to="#060D21" mid="#233357" accent="#64748B" />
        <footer className="w-full bg-[#060D21] text-[#94A3B8] pb-[calc(env(safe-area-inset-bottom,0px)+64px)] md:pb-[env(safe-area-inset-bottom,0px)]">
          <div className="mx-auto max-w-[1360px] px-4 pt-12 pb-8 sm:px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div>
                <Link href="/" className="inline-flex items-center gap-3">
                  <NstPixelLogo className="h-9 w-9" />
                  <span className="font-pixel-display text-4xl leading-none tracking-wider text-[#F8FAFC]">
                    {FEST_CONFIG.name}
                  </span>
                </Link>
                <p className="font-editorial mt-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#B6FF33]">
                  {FEST_CONFIG.tagline}
                </p>
                <p className="font-editorial mt-1.5 text-xs text-[#94A3B8]">
                  {FEST_CONFIG.institution}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 font-editorial text-[11px] font-semibold uppercase tracking-[0.15em]">
                <a
                  href={DEV_CLUB_GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-[#B6FF33]"
                >
                  GitHub <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={DEV_CLUB_CONTRIBUTORS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-[#B6FF33]"
                >
                  Contributors <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={DEV_CLUB_PROJECT_LEAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-[#B6FF33]"
                >
                  Lead <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsCreditsOpen(true)}
                  className="cursor-pointer border-0 bg-transparent p-0 font-editorial text-[11px] font-semibold uppercase tracking-[0.15em] text-[#38BDF8] transition-colors hover:text-[#B6FF33]"
                >
                  Credits
                </button>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 sm:flex-row sm:items-center">
              <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 font-editorial text-[10px] font-semibold uppercase tracking-[0.16em]">
                <Link href="/student/campus/discover" className="text-[#94A3B8] hover:text-[#B6FF33]">
                  EVENTS
                </Link>
                <Link href="/student/events" className="text-[#94A3B8] hover:text-[#B6FF33]">
                  PASSES
                </Link>
                <Link href="/student/campus/clubs" className="text-[#94A3B8] hover:text-[#B6FF33]">
                  CLUBS
                </Link>
                <Link href="/projects" className="text-[#94A3B8] hover:text-[#B6FF33]">
                  PROJECTS
                </Link>
                <Link href="/students" className="text-[#94A3B8] hover:text-[#B6FF33]">
                  STUDENTS
                </Link>
                <Link href="/privacy-policy" className="text-[#94A3B8] hover:text-[#B6FF33]">
                  PRIVACY
                </Link>
              </nav>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                v{DASHBOARD_APP_VERSION} · NST SDC
              </span>
            </div>
          </div>
        </footer>
      </div>

      <DevClubCreditsModal
        isOpen={isCreditsOpen}
        onClose={() => setIsCreditsOpen(false)}
      />
    </>
  );
}
