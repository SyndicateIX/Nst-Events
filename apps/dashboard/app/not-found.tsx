import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { NstPixelLogo } from '@/components/nst/PixelArt';

export default function NotFound() {
  return (
    <div className="nst-pixel-theme nst-hero-sky relative flex min-h-screen w-full flex-col items-center justify-center p-6 overflow-hidden">
      <div className="nst-dots-dark pointer-events-none fixed inset-0 opacity-60" aria-hidden="true" />

      <div
        className="font-pixel-display pointer-events-none absolute select-none text-[30vw] leading-none text-[#38BDF8]/[0.05]"
        aria-hidden="true"
      >
        404
      </div>

      <div className="relative z-10 w-full max-w-lg border border-[#38BDF8]/35 bg-[#0B1736]/92 p-8 sm:p-10 backdrop-blur-md">
        <div className="mb-6 flex items-center justify-between border-b border-white/12 pb-4">
          <div className="flex items-center gap-3">
            <NstPixelLogo className="h-8 w-8" />
            <span className="font-pixel-hud text-[10px] text-[#B6FF33]">
              OFF THE MAP // 404
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
            PUNE · 2026
          </span>
        </div>

        <h1 className="font-editorial text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Island not found.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
          The route you asked for isn&apos;t charted on this realm. Head back to the main fest world or explore upcoming campus events.
        </p>

        <div className="mt-6 flex items-center gap-3 border border-[#F59E0B]/30 bg-[#060D21]/80 p-4 text-xs text-[#E2E8F0]">
          <Compass className="h-4 w-4 shrink-0 text-[#F59E0B]" />
          <span>Check the URL or continue from the home page or discovery hub.</span>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="nst-btn-primary flex-1 px-6 py-3.5 text-xs">
            BACK TO FEST <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/student/campus/discover" className="nst-btn-secondary px-6 py-3.5 text-xs">
            EXPLORE EVENTS
          </Link>
        </div>
      </div>
    </div>
  );
}
