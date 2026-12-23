'use client';

import React from 'react';

export function NstPixelLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="16" height="16" fill="#060D21" />
      <rect x="1" y="1" width="14" height="14" fill="#0B1736" />
      <rect x="1" y="1" width="14" height="1" fill="#38BDF8" />
      {/* Pixel N */}
      <rect x="3" y="3" width="2" height="10" fill="#B6FF33" />
      <rect x="11" y="3" width="2" height="10" fill="#B6FF33" />
      <rect x="5" y="5" width="2" height="2" fill="#B6FF33" />
      <rect x="7" y="7" width="2" height="2" fill="#F4F1EA" />
      <rect x="9" y="9" width="2" height="2" fill="#B6FF33" />
      {/* Warm gold corner spark */}
      <rect x="12" y="2" width="2" height="2" fill="#F59E0B" />
    </svg>
  );
}

/**
 * Dimensional 3D blocky/retro-pixel NST EVENTS wordmark for the hero right-side stack.
 * Thick dark outer stroke, bright cream-to-lime-green vertical gradient fill,
 * subtle bevel extrusion shadow, and letter-hugging sheen sweep.
 */
export function NstEventsHeroWordmark({
  text = 'NST EVENTS',
  className = '',
}: {
  text?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 960 172"
      className={`block h-auto w-full select-none overflow-visible ${className}`}
      role="img"
      aria-label={text}
    >
      <defs>
        <linearGradient id="nst-events-face-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="32%" stopColor="#F5FBE0" />
          <stop offset="68%" stopColor="#D4FF6A" />
          <stop offset="100%" stopColor="#B6FF33" />
        </linearGradient>
        <linearGradient id="nst-events-rim-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <filter id="nst-events-soft-shadow" x="-12%" y="-24%" width="124%" height="162%">
          <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#B6FF33" floodOpacity="0.28" />
          <feDropShadow dx="0" dy="10" stdDeviation="5" floodColor="#040A1E" floodOpacity="0.58" />
        </filter>
        <linearGradient id="nst-events-sheen-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="45%" stopColor="#FFFDF5" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="nst-events-letter-mask">
          <text
            x="480"
            y="114"
            textAnchor="middle"
            fontFamily="var(--font-jersey), 'Jersey 10', ui-monospace, monospace"
            fontSize="152"
            letterSpacing="5"
            fill="#FFFFFF"
          >
            {text}
          </text>
        </mask>
      </defs>

      <g filter="url(#nst-events-soft-shadow)">
        {/* Thick black 3D bevel extrusion depth */}
        <text
          x="480"
          y="133"
          textAnchor="middle"
          fontFamily="var(--font-jersey), 'Jersey 10', ui-monospace, monospace"
          fontSize="152"
          letterSpacing="5"
          fill="#05080F"
          stroke="#05080F"
          strokeWidth="24"
          strokeLinejoin="round"
        >
          {text}
        </text>
        <text
          x="480"
          y="126"
          textAnchor="middle"
          fontFamily="var(--font-jersey), 'Jersey 10', ui-monospace, monospace"
          fontSize="152"
          letterSpacing="5"
          fill="#0A1424"
          stroke="#05080F"
          strokeWidth="20"
          strokeLinejoin="round"
        >
          {text}
        </text>
        <text
          x="480"
          y="119"
          textAnchor="middle"
          fontFamily="var(--font-jersey), 'Jersey 10', ui-monospace, monospace"
          fontSize="152"
          letterSpacing="5"
          fill="#16293F"
          stroke="#05080F"
          strokeWidth="16"
          strokeLinejoin="round"
        >
          {text}
        </text>

        {/* Cream-to-lime-green vertical gradient face with crisp thick black stroke */}
        <text
          x="480"
          y="114"
          textAnchor="middle"
          fontFamily="var(--font-jersey), 'Jersey 10', ui-monospace, monospace"
          fontSize="152"
          letterSpacing="5"
          fill="url(#nst-events-face-grad)"
          stroke="#05080F"
          strokeWidth="10"
          paintOrder="stroke fill"
          strokeLinejoin="round"
        >
          {text}
        </text>

        {/* Top bevel white highlight */}
        <text
          x="480"
          y="112"
          textAnchor="middle"
          fontFamily="var(--font-jersey), 'Jersey 10', ui-monospace, monospace"
          fontSize="152"
          letterSpacing="5"
          fill="url(#nst-events-rim-grad)"
          pointerEvents="none"
        >
          {text}
        </text>

        {/* Letter-hugging sheen sweep */}
        <g mask="url(#nst-events-letter-mask)" pointerEvents="none">
          <rect
            x="-220"
            y="0"
            width="200"
            height="172"
            fill="url(#nst-events-sheen-grad)"
            className="animate-wordmark-sheen"
          />
        </g>
      </g>
    </svg>
  );
}

/**
 * Tiny crisp 4-point white pixel diamond/star used in sky sparkles & hero divider.
 */
export function FourPointPixelStar({ className = 'w-3 h-3', fill = '#FFFFFF' }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 11 11" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="5" y="0" width="1" height="11" fill={fill} />
      <rect x="0" y="5" width="11" height="1" fill={fill} />
      <rect x="4" y="4" width="3" height="3" fill={fill} />
      <rect x="3" y="5" width="5" height="1" fill={fill} />
      <rect x="5" y="3" width="1" height="5" fill={fill} />
    </svg>
  );
}

export function PixelCloud({
  className = '',
  fill = '#1E3563',
  shade = '#0E1F42',
  highlight = '#38BDF8',
}: {
  className?: string;
  fill?: string;
  shade?: string;
  highlight?: string;
}) {
  return (
    <svg
      viewBox="0 0 44 16"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="12" y="2" width="10" height="2" fill={highlight} opacity="0.35" />
      <rect x="12" y="4" width="12" height="4" fill={fill} />
      <rect x="24" y="6" width="8" height="2" fill={fill} />
      <rect x="6" y="6" width="28" height="6" fill={fill} />
      <rect x="2" y="10" width="40" height="4" fill={fill} />
      <rect x="2" y="12" width="40" height="2" fill={shade} />
      <rect x="8" y="10" width="6" height="2" fill={shade} />
      <rect x="28" y="10" width="8" height="2" fill={shade} />
    </svg>
  );
}

/**
 * Small sunlit floating pixel satellite islet for parallax depth beside the main castle island.
 */
export function FloatingSatelliteIslet({
  className = '',
  variant = 'left',
}: {
  className?: string;
  variant?: 'left' | 'right';
}) {
  if (variant === 'right') {
    return (
      <svg viewBox="0 0 28 20" className={className} shapeRendering="crispEdges" aria-hidden="true">
        {/* Lush grassy cap */}
        <rect x="4" y="4" width="20" height="3" fill="#4ADE80" />
        <rect x="2" y="6" width="24" height="2" fill="#22C55E" />
        {/* Tiny blossom bush */}
        <rect x="18" y="1" width="4" height="3" fill="#F9A8D4" />
        <rect x="19" y="3" width="2" height="2" fill="#92400E" />
        {/* Tapering sunlit rock underside */}
        <rect x="4" y="8" width="20" height="3" fill="#9A7248" />
        <rect x="7" y="11" width="14" height="3" fill="#785636" />
        <rect x="10" y="14" width="8" height="3" fill="#5A3E28" />
        <rect x="12" y="17" width="4" height="2" fill="#452F1E" />
        {/* Tiny cyan crystal glint */}
        <rect x="8" y="10" width="2" height="2" fill="#38BDF8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 18" className={className} shapeRendering="crispEdges" aria-hidden="true">
      <rect x="3" y="4" width="18" height="3" fill="#86EFAC" />
      <rect x="2" y="6" width="20" height="2" fill="#16A34A" />
      {/* Tiny pixel pine tree */}
      <rect x="6" y="0" width="4" height="3" fill="#15803D" />
      <rect x="5" y="2" width="6" height="2" fill="#22C55E" />
      <rect x="4" y="8" width="16" height="3" fill="#9A7248" />
      <rect x="7" y="11" width="10" height="3" fill="#6F4E30" />
      <rect x="9" y="14" width="6" height="3" fill="#4E3622" />
      <rect x="14" y="10" width="2" height="2" fill="#38BDF8" />
    </svg>
  );
}

/**
 * Tiny glowing pale-yellow pixel moon for the top of the starry night Events section.
 */
export function PixelNightMoon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="7" y="1" width="10" height="2" fill="#FEF9C3" />
      <rect x="4" y="3" width="16" height="2" fill="#FEF08A" />
      <rect x="3" y="5" width="18" height="2" fill="#FEF08A" />
      <rect x="1" y="7" width="22" height="10" fill="#FDE68A" />
      <rect x="3" y="17" width="18" height="2" fill="#FCD34D" />
      <rect x="4" y="19" width="16" height="2" fill="#FCD34D" />
      <rect x="7" y="21" width="10" height="2" fill="#F59E0B" opacity="0.65" />
      {/* Subtle pixel craters */}
      <rect x="6" y="7" width="3" height="3" fill="#F59E0B" opacity="0.28" />
      <rect x="14" y="11" width="4" height="3" fill="#F59E0B" opacity="0.22" />
      <rect x="9" y="14" width="2" height="2" fill="#F59E0B" opacity="0.28" />
    </svg>
  );
}

/**
 * Clean 2-tone stepped voxel transition divider bridging two section backgrounds
 * (no jarring extra stripe colors floating between cream and navy).
 */
export function PixelVoxelDivider({
  from = '#040A1E',
  to = '#F7F5EE',
  flip = false,
}: {
  from?: string;
  to?: string;
  mid?: string;
  accent?: string;
  flip?: boolean;
}) {
  // Deterministic 24-column stepped silhouette (0..3 block height rising cleanly into `to`)
  const colWidth = 1200 / 24;
  const heights = [
    1, 2, 1, 0, 1, 2, 3, 2, 1, 0, 1, 2, 1, 2, 3, 1, 0, 1, 2, 1, 2, 1, 0, 1,
  ];

  return (
    <div
      className="w-full overflow-hidden leading-none select-none pointer-events-none block -my-px"
      style={{ backgroundColor: from, transform: flip ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="w-full h-6 md:h-10 block"
        shapeRendering="crispEdges"
      >
        <rect x="0" y="30" width="1200" height="10" fill={to} />
        {heights.map((h, idx) =>
          h > 0 ? (
            <rect
              key={idx}
              x={idx * colWidth}
              y={30 - h * 10}
              width={colWidth + 0.6}
              height={h * 10 + 1}
              fill={to}
            />
          ) : null,
        )}
      </svg>
    </div>
  );
}

/**
 * Backward-compatible alias used by existing inner pages (e.g. student home).
 */
export function PixelStepDivider({
  from = '#060D21',
  to = '#F4F1EA',
  flip = false,
}: {
  from?: string;
  to?: string;
  flip?: boolean;
}) {
  return <PixelVoxelDivider from={from} to={to} flip={flip} />;
}

export function CampusSkylineSilhouette() {
  return (
    <svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="xMidYMax slice"
      className="w-full h-full block"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Distant hills layer */}
      <path
        fill="#0E1D40"
        d="M0,220 L0,130 L80,130 L80,115 L180,115 L180,100 L280,100 L280,120 L400,120 L400,108 L520,108 L520,128 L660,128 L660,96 L780,96 L780,118 L920,118 L920,102 L1060,102 L1060,124 L1200,124 L1200,108 L1340,108 L1340,132 L1440,132 L1440,220 Z"
      />
      {/* Midground NST Campus Buildings */}
      <path
        fill="#081229"
        d="M0,220 L0,156 L50,156 L50,140 L110,140 L110,156 L170,156 L170,112 L250,112 L250,96 L270,96 L270,84 L290,84 L290,96 L310,96 L310,112 L340,112 L340,152 L420,152 L420,126 L510,126 L510,148 L610,148 L610,118 L660,118 L660,92 L720,76 L780,92 L780,118 L830,118 L830,148 L930,148 L930,120 L1020,120 L1020,146 L1100,146 L1100,108 L1190,108 L1190,134 L1260,134 L1260,152 L1340,152 L1340,128 L1400,128 L1400,156 L1440,156 L1440,220 Z"
      />
      {/* Lit campus windows */}
      <g>
        <rect x="190" y="124" width="8" height="8" fill="#FDE68A" opacity="0.85" />
        <rect x="210" y="124" width="8" height="8" fill="#38BDF8" opacity="0.85" />
        <rect x="230" y="124" width="8" height="8" fill="#F4F1EA" opacity="0.6" />
        <rect x="190" y="140" width="8" height="8" fill="#38BDF8" opacity="0.65" />
        <rect x="230" y="140" width="8" height="8" fill="#B6FF33" opacity="0.85" />
        <rect x="276" y="96" width="8" height="8" fill="#F59E0B" opacity="0.95" />
        <rect x="440" y="138" width="8" height="8" fill="#FDE68A" opacity="0.7" />
        <rect x="462" y="138" width="8" height="8" fill="#B6FF33" opacity="0.8" />
        <rect x="484" y="138" width="8" height="8" fill="#38BDF8" opacity="0.65" />
        {/* Main auditorium spire lights */}
        <rect x="692" y="102" width="10" height="10" fill="#FDE68A" opacity="0.9" />
        <rect x="714" y="102" width="12" height="10" fill="#B6FF33" opacity="0.95" />
        <rect x="738" y="102" width="10" height="10" fill="#FDE68A" opacity="0.9" />
        <rect x="676" y="128" width="10" height="10" fill="#38BDF8" opacity="0.8" />
        <rect x="700" y="128" width="10" height="10" fill="#F4F1EA" opacity="0.85" />
        <rect x="728" y="128" width="10" height="10" fill="#38BDF8" opacity="0.85" />
        <rect x="754" y="128" width="10" height="10" fill="#F59E0B" opacity="0.8" />
        <rect x="950" y="132" width="8" height="8" fill="#FDE68A" opacity="0.75" />
        <rect x="974" y="132" width="8" height="8" fill="#38BDF8" opacity="0.8" />
        <rect x="996" y="132" width="8" height="8" fill="#B6FF33" opacity="0.7" />
        <rect x="1120" y="122" width="8" height="8" fill="#FDE68A" opacity="0.85" />
        <rect x="1142" y="122" width="8" height="8" fill="#38BDF8" opacity="0.75" />
        <rect x="1164" y="122" width="8" height="8" fill="#F4F1EA" opacity="0.65" />
        <rect x="1120" y="140" width="8" height="8" fill="#F59E0B" opacity="0.85" />
        <rect x="1164" y="140" width="8" height="8" fill="#38BDF8" opacity="0.8" />
      </g>
      {/* Foreground stepped base */}
      <path
        fill="#060D21"
        d="M0,220 L0,180 L120,180 L120,172 L240,172 L240,184 L380,184 L380,168 L520,168 L520,180 L650,180 L650,164 L790,164 L790,180 L940,180 L940,170 L1080,170 L1080,184 L1240,184 L1240,172 L1380,172 L1380,182 L1440,182 L1440,220 Z"
      />
    </svg>
  );
}

export function CampusVoxelScene() {
  return (
    <div className="relative w-full aspect-[4/3] bg-[#F4F1EA] overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/campus-adypu-isometric.jpg"
        alt="Isometric pixel-art illustration of Newton School of Technology ADYPU Pune campus courtyard"
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export function EventPixelEmblem({ kind }: { kind: string }) {
  switch (kind.toUpperCase()) {
    case 'HACKATHON':
    case 'TECH':
      return (
        <svg viewBox="0 0 24 24" className="w-11 h-11" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="4" width="20" height="14" fill="#060D21" />
          <rect x="3" y="5" width="18" height="12" fill="#0E1B3D" />
          <rect x="3" y="5" width="18" height="2" fill="#38BDF8" />
          <rect x="6" y="9" width="2" height="2" fill="#B6FF33" />
          <rect x="8" y="11" width="2" height="2" fill="#B6FF33" />
          <rect x="6" y="13" width="2" height="2" fill="#B6FF33" />
          <rect x="12" y="13" width="5" height="2" fill="#F4F1EA" />
          <rect x="8" y="18" width="8" height="2" fill="#B6FF33" />
        </svg>
      );
    case 'MUSIC':
    case 'CULTURAL':
      return (
        <svg viewBox="0 0 24 24" className="w-11 h-11" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="8" y="4" width="10" height="3" fill="#38BDF8" />
          <rect x="8" y="7" width="2" height="11" fill="#38BDF8" />
          <rect x="16" y="7" width="2" height="9" fill="#F59E0B" />
          <rect x="4" y="15" width="6" height="5" fill="#B6FF33" />
          <rect x="12" y="13" width="6" height="5" fill="#F59E0B" />
          <rect x="6" y="16" width="2" height="2" fill="#060D21" />
          <rect x="14" y="14" width="2" height="2" fill="#060D21" />
        </svg>
      );
    case 'ESPORTS':
    case 'COMPETITION':
    case 'SPORTS':
      return (
        <svg viewBox="0 0 24 24" className="w-11 h-11" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="8" width="18" height="9" fill="#060D21" />
          <rect x="4" y="9" width="16" height="7" fill="#0E1B3D" />
          <rect x="6" y="11" width="4" height="2" fill="#B6FF33" />
          <rect x="7" y="10" width="2" height="4" fill="#B6FF33" />
          <rect x="14" y="10" width="2" height="2" fill="#38BDF8" />
          <rect x="16" y="12" width="2" height="2" fill="#F59E0B" />
          <rect x="4" y="17" width="4" height="2" fill="#38BDF8" />
          <rect x="16" y="17" width="4" height="2" fill="#38BDF8" />
        </svg>
      );
    case 'WORKSHOP':
    case 'SEMINAR':
    case 'AI':
      return (
        <svg viewBox="0 0 24 24" className="w-11 h-11" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" fill="#060D21" />
          <rect x="7" y="7" width="10" height="10" fill="#0E1B3D" />
          <rect x="9" y="9" width="6" height="6" fill="#38BDF8" />
          <rect x="11" y="11" width="2" height="2" fill="#F4F1EA" />
          <rect x="8" y="3" width="2" height="3" fill="#B6FF33" />
          <rect x="14" y="3" width="2" height="3" fill="#B6FF33" />
          <rect x="8" y="18" width="2" height="3" fill="#B6FF33" />
          <rect x="14" y="18" width="2" height="3" fill="#B6FF33" />
          <rect x="3" y="8" width="3" height="2" fill="#F59E0B" />
          <rect x="3" y="14" width="3" height="2" fill="#F59E0B" />
          <rect x="18" y="8" width="3" height="2" fill="#F59E0B" />
          <rect x="18" y="14" width="3" height="2" fill="#F59E0B" />
        </svg>
      );
    case 'DESIGN':
    case 'ART':
      return (
        <svg viewBox="0 0 24 24" className="w-11 h-11" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" fill="#060D21" />
          <rect x="5" y="5" width="7" height="7" fill="#B6FF33" />
          <rect x="12" y="5" width="7" height="7" fill="#38BDF8" />
          <rect x="5" y="12" width="7" height="7" fill="#F59E0B" />
          <rect x="12" y="12" width="7" height="7" fill="#F4F1EA" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-11 h-11" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="10" y="2" width="4" height="4" fill="#F59E0B" />
          <rect x="6" y="6" width="12" height="12" fill="#38BDF8" />
          <rect x="8" y="8" width="8" height="8" fill="#060D21" />
          <rect x="10" y="10" width="4" height="4" fill="#B6FF33" />
          <rect x="2" y="10" width="4" height="4" fill="#F4F1EA" />
          <rect x="18" y="10" width="4" height="4" fill="#F4F1EA" />
          <rect x="10" y="18" width="4" height="4" fill="#F59E0B" />
        </svg>
      );
  }
}
