'use client';

import React from 'react';

/**
 * Crisp retro-fantasy pixel-art SVG banners (shapeRendering="crispEdges")
 * used for the Day 0–3 schedule strip and Dance / Film & Theatre event cards.
 * Zero network cost, infinite Retina sharpness.
 */

export function Day0DevForgeBanner({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#040A1E] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/day0-devforge.jpg"
        alt="16-bit pixel-art glowing hacker forge workbench at night for Day 0 DevForge"
        className="block h-full w-full object-cover [image-rendering:pixelated]"
      />
      <svg
        viewBox="0 0 160 90"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="day0-monitor-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Soft cyan screen-glow breathing over dual monitors */}
        <circle cx="80" cy="44" r="22" fill="url(#day0-monitor-glow)" className="day-glow-breathe" />
        {/* Blinking green terminal cursor + subtle line highlight */}
        <rect x="70" y="45" width="3" height="2" fill="#B6FF33" className="day-cursor-blink" />
        <rect x="68" y="41" width="10" height="1.5" fill="#38BDF8" opacity="0.7" className="day-code-pulse" />
        {/* Floating pixel code runes */}
        <rect x="52" y="18" width="2" height="2" fill="#38BDF8" className="day-pixel-float-1" />
        <rect x="104" y="16" width="2" height="2" fill="#B6FF33" className="day-pixel-float-2" />
        <rect x="44" y="28" width="2" height="2" fill="#B6FF33" className="day-pixel-float-2" />
        <rect x="114" y="30" width="2" height="2" fill="#38BDF8" className="day-pixel-float-1" />
      </svg>
    </div>
  );
}

export function Day1IgniteBanner({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#040A1E] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/day1-ignite.jpg"
        alt="16-bit pixel-art neon festival entrance arch with spark fountains for Day 1 Ignite"
        className="block h-full w-full object-cover [image-rendering:pixelated]"
      />
      <svg
        viewBox="0 0 160 90"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="day1-amber-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="day1-magenta-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F472B6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="day1-lime-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B6FF33" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Soft radial spark-fountain glows (no hard rectangles) */}
        <circle cx="48" cy="30" r="18" fill="url(#day1-amber-glow)" className="day-glow-breathe" />
        <circle cx="104" cy="26" r="16" fill="url(#day1-magenta-glow)" className="day-glow-breathe" />
        <circle cx="116" cy="34" r="14" fill="url(#day1-lime-glow)" className="day-glow-breathe" />
        {/* Rising festival sparks (amber, magenta, lime) */}
        <rect x="46" y="24" width="2" height="2" fill="#FDE047" className="day-ember-1" />
        <rect x="52" y="18" width="1.5" height="1.5" fill="#FB923C" className="day-ember-2" />
        <rect x="42" y="28" width="1.5" height="1.5" fill="#FEF08A" className="day-ember-3" />
        <rect x="102" y="20" width="2" height="2" fill="#F472B6" className="day-ember-2" />
        <rect x="107" y="14" width="1.5" height="1.5" fill="#FDE047" className="day-ember-1" />
        <rect x="115" y="28" width="2" height="2" fill="#B6FF33" className="day-ember-3" />
        <rect x="120" y="34" width="1.5" height="1.5" fill="#86EFAC" className="day-ember-1" />
        {/* Subtle warm lantern twinkle under the stage arch */}
        <rect x="61" y="47" width="2" height="2" fill="#FEF9C3" className="day-pixel-float-1" />
        <rect x="75" y="44" width="2" height="2" fill="#FEF9C3" className="day-pixel-float-2" />
        <rect x="85" y="44" width="2" height="2" fill="#FEF9C3" className="day-pixel-float-1" />
        <rect x="97" y="47" width="2" height="2" fill="#FEF9C3" className="day-pixel-float-2" />
      </svg>
    </div>
  );
}

export function Day2BattlefieldBanner({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#040A1E] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/day2-battlefield.jpg"
        alt="16-bit pixel-art neon esports battle arena with crossed energy blades for Day 2 The Battlefield"
        className="block h-full w-full object-cover [image-rendering:pixelated]"
      />
      <svg
        viewBox="0 0 160 90"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {/* Opposing cyan & gold spotlight beam breathing */}
        <polygon points="10,0 32,0 82,76 58,76" fill="#38BDF8" opacity="0.12" className="day-spotlight-left" />
        <polygon points="150,0 128,0 78,76 102,76" fill="#F59E0B" opacity="0.12" className="day-spotlight-right" />
        {/* Diagonal glint sweep across crossed energy blades */}
        <defs>
          <clipPath id="day2-blades-clip">
            <rect x="60" y="12" width="40" height="36" />
          </clipPath>
        </defs>
        <g clipPath="url(#day2-blades-clip)">
          <polygon points="64,46 72,46 92,14 84,14" fill="#FFFFFF" className="day-sword-glint" />
        </g>
        {/* Center blade intersection clash pulse + sparks */}
        <g className="day-clash-pulse">
          <rect x="77" y="25" width="6" height="6" fill="#FFFFFF" opacity="0.85" />
          <rect x="74" y="27" width="12" height="2" fill="#B6FF33" opacity="0.85" />
        </g>
        <rect x="68" y="16" width="2" height="2" fill="#38BDF8" className="day-pixel-float-1" />
        <rect x="90" y="16" width="2" height="2" fill="#FDE047" className="day-pixel-float-2" />
      </svg>
    </div>
  );
}

export function Day3FinaleBanner({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#040A1E] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/day3-finale.jpg"
        alt="16-bit pixel-art golden championship chalice on a glowing stage podium for Day 3 The Grand Finale"
        className="block h-full w-full object-cover [image-rendering:pixelated]"
      />
      <svg
        viewBox="0 0 160 90"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {/* Alternating golden stage light beams */}
        <polygon points="44,0 64,0 86,62 66,62" fill="#FDE047" opacity="0.12" className="day-beam-1" />
        <polygon points="116,0 96,0 74,62 94,62" fill="#FDE047" opacity="0.12" className="day-beam-2" />
        {/* Diagonal shimmer sweep across chalice */}
        <defs>
          <clipPath id="day3-chalice-clip">
            <rect x="68" y="26" width="24" height="24" />
          </clipPath>
        </defs>
        <g clipPath="url(#day3-chalice-clip)">
          <polygon points="66,50 74,50 82,26 74,26" fill="#FFFFFF" className="day-trophy-shine" />
        </g>
        {/* Twinkling confetti pixels */}
        <rect x="52" y="22" width="2" height="2" fill="#B6FF33" className="day-confetti-1" />
        <rect x="106" y="24" width="2" height="2" fill="#38BDF8" className="day-confetti-2" />
        <rect x="60" y="38" width="2" height="2" fill="#FDE047" className="day-confetti-3" />
        <rect x="98" y="36" width="2" height="2" fill="#FFFFFF" className="day-confetti-1" />
        <rect x="40" y="30" width="2" height="2" fill="#F59E0B" className="day-confetti-2" />
        <rect x="118" y="32" width="2" height="2" fill="#B6FF33" className="day-confetti-3" />
      </svg>
    </div>
  );
}

export function EventDanceBanner({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 100"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel-art neon street dance stage"
    >
      <rect x="0" y="0" width="160" height="100" fill="#060D21" />
      <polygon points="10,0 42,0 96,78 52,78" fill="#F59E0B" opacity="0.2" />
      <polygon points="150,0 118,0 64,78 108,78" fill="#38BDF8" opacity="0.22" />
      <polygon points="62,0 98,0 118,78 42,78" fill="#B6FF33" opacity="0.1" />
      {/* Speaker Stacks */}
      <rect x="10" y="34" width="20" height="38" fill="#111C3A" />
      <rect x="14" y="40" width="12" height="12" fill="#060D21" />
      <rect x="16" y="42" width="8" height="8" fill="#38BDF8" opacity="0.5" />
      <rect x="14" y="56" width="12" height="12" fill="#060D21" />
      <rect x="16" y="58" width="8" height="8" fill="#F59E0B" opacity="0.5" />
      <rect x="130" y="34" width="20" height="38" fill="#111C3A" />
      <rect x="134" y="40" width="12" height="12" fill="#060D21" />
      <rect x="136" y="42" width="8" height="8" fill="#38BDF8" opacity="0.5" />
      <rect x="134" y="56" width="12" height="12" fill="#060D21" />
      <rect x="136" y="58" width="8" height="8" fill="#B6FF33" opacity="0.5" />
      {/* Equalizer wall bars */}
      <g fill="#B6FF33" opacity="0.55">
        <rect x="44" y="52" width="4" height="14" />
        <rect x="52" y="44" width="4" height="22" />
        <rect x="60" y="48" width="4" height="18" />
        <rect x="96" y="46" width="4" height="20" />
        <rect x="104" y="40" width="4" height="26" />
        <rect x="112" y="50" width="4" height="16" />
      </g>
      {/* Reflective checkered dance floor */}
      <rect x="0" y="70" width="160" height="30" fill="#0B1633" />
      <rect x="24" y="74" width="22" height="6" fill="#38BDF8" opacity="0.35" />
      <rect x="52" y="74" width="22" height="6" fill="#F59E0B" opacity="0.35" />
      <rect x="80" y="74" width="22" height="6" fill="#B6FF33" opacity="0.35" />
      <rect x="108" y="74" width="22" height="6" fill="#38BDF8" opacity="0.35" />
      {/* Dynamic pixel dancer silhouettes */}
      <g fill="#F8FAFC">
        {/* Center dancer */}
        <rect x="76" y="34" width="8" height="8" />
        <rect x="72" y="42" width="16" height="14" fill="#B6FF33" />
        <rect x="64" y="40" width="8" height="4" />
        <rect x="88" y="36" width="8" height="4" />
        <rect x="72" y="56" width="6" height="14" fill="#0F172A" />
        <rect x="82" y="56" width="6" height="14" fill="#0F172A" />
        <rect x="68" y="68" width="8" height="3" fill="#38BDF8" />
        <rect x="84" y="68" width="8" height="3" fill="#38BDF8" />
      </g>
      <rect x="48" y="84" width="64" height="2" fill="#FDE047" opacity="0.5" />
    </svg>
  );
}

export function EventFilmBanner({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 100"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel-art outdoor cinema and theatre stage"
    >
      <rect x="0" y="0" width="160" height="100" fill="#040A1E" />
      {/* Stars */}
      <rect x="44" y="10" width="2" height="2" fill="#FEF08A" />
      <rect x="88" y="8" width="2" height="2" fill="#FFFFFF" />
      <rect x="116" y="14" width="2" height="2" fill="#38BDF8" />
      {/* Glowing cinema screen */}
      <rect x="34" y="20" width="92" height="48" fill="#1E293B" />
      <rect x="38" y="24" width="84" height="40" fill="#0E1B3D" />
      {/* Projector beam */}
      <polygon points="0,48 38,26 38,62" fill="#38BDF8" opacity="0.22" />
      {/* Dramatic frame inside screen */}
      <rect x="50" y="34" width="24" height="18" fill="#38BDF8" opacity="0.45" />
      <rect x="82" y="30" width="28" height="24" fill="#F59E0B" opacity="0.38" />
      {/* Theatre side curtains */}
      <rect x="20" y="14" width="16" height="60" fill="#7F1D1D" />
      <rect x="24" y="14" width="4" height="60" fill="#B91C1C" />
      <rect x="124" y="14" width="16" height="60" fill="#7F1D1D" />
      <rect x="128" y="14" width="4" height="60" fill="#B91C1C" />
      <rect x="18" y="12" width="124" height="6" fill="#991B1B" />
      <rect x="18" y="18" width="124" height="2" fill="#F59E0B" />
      {/* Wooden stage & footlights */}
      <rect x="0" y="72" width="160" height="28" fill="#291B15" />
      <rect x="0" y="72" width="160" height="3" fill="#633D29" />
      <rect x="36" y="70" width="6" height="3" fill="#FDE047" />
      <rect x="77" y="70" width="6" height="3" fill="#FDE047" />
      <rect x="118" y="70" width="6" height="3" fill="#FDE047" />
      {/* Clapperboard center stage */}
      <rect x="66" y="54" width="28" height="18" fill="#0F172A" />
      <rect x="66" y="50" width="28" height="5" fill="#F8FAFC" />
      <rect x="72" y="50" width="4" height="5" fill="#0F172A" />
      <rect x="82" y="50" width="4" height="5" fill="#0F172A" />
      <rect x="70" y="59" width="20" height="2" fill="#B6FF33" opacity="0.7" />
      <rect x="70" y="64" width="12" height="2" fill="#38BDF8" opacity="0.7" />
    </svg>
  );
}

export function DayScheduleBanner({ id }: { id: string }) {
  switch (id) {
    case 'day-0':
      return <Day0DevForgeBanner />;
    case 'day-1':
      return <Day1IgniteBanner />;
    case 'day-2':
      return <Day2BattlefieldBanner />;
    case 'day-3':
      return <Day3FinaleBanner />;
    default:
      return <Day0DevForgeBanner />;
  }
}

export function SpecialEventBanner({ id }: { id: string }) {
  if (id === 'showcase-dance') return <EventDanceBanner />;
  if (id === 'showcase-film') return <EventFilmBanner />;
  return null;
}
