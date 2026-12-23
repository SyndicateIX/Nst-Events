'use client';

import React from 'react';

/**
 * Crisp retro-fantasy pixel-art SVG banners (shapeRendering="crispEdges")
 * used for the Day 0–3 schedule strip and Dance / Film & Theatre event cards.
 * Zero network cost, infinite Retina sharpness.
 */

export function Day0DevForgeBanner({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 90"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel-art glowing laptop hackathon scene for Day 0 DevForge"
    >
      {/* Daytime-to-dusk sky bands */}
      <rect x="0" y="0" width="160" height="20" fill="#1E4E79" />
      <rect x="0" y="20" width="160" height="18" fill="#2B6B9E" />
      <rect x="0" y="38" width="160" height="14" fill="#4C9AC2" />
      <rect x="0" y="52" width="160" height="8" fill="#9BD7E8" />
      {/* Sunlit clouds */}
      <rect x="14" y="14" width="22" height="4" fill="#E0F2FE" />
      <rect x="18" y="11" width="12" height="3" fill="#FFFFFF" />
      <rect x="114" y="18" width="28" height="4" fill="#E0F2FE" />
      <rect x="122" y="15" width="14" height="3" fill="#FFFFFF" />
      {/* Subtle twinkling dusk stars */}
      <rect x="52" y="8" width="2" height="2" fill="#FEF08A" />
      <rect x="92" y="12" width="2" height="2" fill="#FFFFFF" />
      <rect x="140" y="9" width="2" height="2" fill="#38BDF8" />

      {/* Distant mountain ridge & stone balustrade */}
      <path d="M0,60 L0,46 L18,46 L18,42 L34,42 L34,50 L62,50 L62,45 L94,45 L94,50 L124,50 L124,41 L142,41 L142,47 L160,47 L160,60 Z" fill="#152B4A" />
      <rect x="0" y="56" width="160" height="10" fill="#2A3B54" />
      <rect x="0" y="56" width="160" height="2" fill="#475D7A" />

      {/* Wooden terrace workbench */}
      <rect x="0" y="64" width="160" height="26" fill="#4A3222" />
      <rect x="0" y="64" width="160" height="3" fill="#734E34" />
      <rect x="0" y="72" width="160" height="2" fill="#3B2618" />

      {/* Soft lime/cyan glow halo around laptop */}
      <rect x="44" y="24" width="72" height="36" fill="#38BDF8" opacity="0.16" />
      <rect x="50" y="30" width="60" height="26" fill="#B6FF33" opacity="0.14" />

      {/* Open Laptop Frame */}
      <rect x="52" y="30" width="56" height="32" fill="#0A162E" />
      <rect x="54" y="32" width="52" height="28" fill="#112244" />
      <rect x="56" y="34" width="48" height="24" fill="#040A1E" />
      {/* Glowing code lines */}
      <rect x="59" y="37" width="10" height="2" fill="#38BDF8" />
      <rect x="71" y="37" width="16" height="2" fill="#B6FF33" />
      <rect x="62" y="41" width="18" height="2" fill="#F59E0B" />
      <rect x="82" y="41" width="14" height="2" fill="#38BDF8" />
      <rect x="62" y="45" width="12" height="2" fill="#B6FF33" />
      <rect x="76" y="45" width="22" height="2" fill="#E2E8F0" />
      <rect x="59" y="49" width="20" height="2" fill="#38BDF8" />
      <rect x="81" y="49" width="9" height="2" fill="#B6FF33" />
      <rect x="59" y="53" width="8" height="2" fill="#B6FF33" />
      {/* Cursor blink pixel */}
      <rect x="69" y="53" width="3" height="2" fill="#FFFFFF" />

      {/* Laptop keyboard base */}
      <rect x="44" y="62" width="72" height="5" fill="#1E293B" />
      <rect x="42" y="66" width="76" height="4" fill="#0F172A" />
      <rect x="50" y="63" width="60" height="2" fill="#334155" />
      <rect x="72" y="67" width="16" height="2" fill="#38BDF8" opacity="0.6" />

      {/* Left steaming coffee mug */}
      <rect x="20" y="58" width="12" height="12" fill="#F4F1EA" />
      <rect x="22" y="60" width="8" height="8" fill="#E5DFD2" />
      <rect x="32" y="61" width="3" height="6" fill="#F4F1EA" />
      <rect x="24" y="51" width="2" height="5" fill="#FFFFFF" opacity="0.65" />
      <rect x="28" y="48" width="2" height="6" fill="#FFFFFF" opacity="0.45" />

      {/* Right potted pixel plant */}
      <rect x="128" y="58" width="14" height="12" fill="#9A5B32" />
      <rect x="126" y="56" width="18" height="3" fill="#B46E3E" />
      <rect x="133" y="46" width="4" height="10" fill="#15803D" />
      <rect x="127" y="42" width="8" height="6" fill="#22C55E" />
      <rect x="135" y="40" width="9" height="7" fill="#4ADE80" />
      <rect x="131" y="36" width="7" height="5" fill="#86EFAC" />

      {/* Floating holographic circuit sparks */}
      <rect x="42" y="26" width="3" height="3" fill="#B6FF33" />
      <rect x="116" y="28" width="3" height="3" fill="#38BDF8" />
      <rect x="78" y="20" width="3" height="3" fill="#F59E0B" />
      <rect x="108" y="18" width="2" height="2" fill="#B6FF33" />
    </svg>
  );
}

export function Day1IgniteBanner({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 90"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel-art glowing fire braziers and torches for Day 1 Ignite"
    >
      {/* Twilight indigo-to-amber sky */}
      <rect x="0" y="0" width="160" height="22" fill="#0B1330" />
      <rect x="0" y="22" width="160" height="18" fill="#1E1F47" />
      <rect x="0" y="40" width="160" height="16" fill="#432946" />
      <rect x="0" y="56" width="160" height="10" fill="#7C3F2C" />

      {/* Stars */}
      <rect x="20" y="10" width="2" height="2" fill="#FEF08A" />
      <rect x="78" y="8" width="2" height="2" fill="#FFFFFF" />
      <rect x="112" y="16" width="2" height="2" fill="#38BDF8" />
      <rect x="142" y="10" width="2" height="2" fill="#FEF08A" />

      {/* Stone amphitheatre stage & central arch */}
      <rect x="0" y="64" width="160" height="26" fill="#141B2D" />
      <rect x="0" y="64" width="160" height="3" fill="#334155" />
      <rect x="52" y="34" width="56" height="30" fill="#1F293D" />
      <rect x="58" y="38" width="44" height="26" fill="#0C1428" />
      <rect x="48" y="30" width="64" height="5" fill="#475569" />
      {/* Fest banner pennant */}
      <rect x="66" y="40" width="6" height="14" fill="#F59E0B" />
      <rect x="77" y="40" width="6" height="18" fill="#38BDF8" />
      <rect x="88" y="40" width="6" height="14" fill="#B6FF33" />

      {/* Left Brazier Flame & Warm Glow */}
      <rect x="14" y="20" width="32" height="32" fill="#F59E0B" opacity="0.16" />
      <rect x="22" y="50" width="16" height="16" fill="#334155" />
      <rect x="19" y="46" width="22" height="5" fill="#475569" />
      <rect x="24" y="34" width="12" height="12" fill="#EA580C" />
      <rect x="26" y="28" width="8" height="16" fill="#F59E0B" />
      <rect x="28" y="22" width="4" height="10" fill="#FDE047" />
      <rect x="28" y="38" width="4" height="6" fill="#FEF9C3" />

      {/* Right Brazier Flame & Warm Glow */}
      <rect x="114" y="20" width="32" height="32" fill="#F59E0B" opacity="0.16" />
      <rect x="122" y="50" width="16" height="16" fill="#334155" />
      <rect x="119" y="46" width="22" height="5" fill="#475569" />
      <rect x="124" y="34" width="12" height="12" fill="#EA580C" />
      <rect x="126" y="28" width="8" height="16" fill="#F59E0B" />
      <rect x="128" y="22" width="4" height="10" fill="#FDE047" />
      <rect x="128" y="38" width="4" height="6" fill="#FEF9C3" />

      {/* Center Stage Glow Tile */}
      <rect x="52" y="68" width="56" height="3" fill="#F59E0B" opacity="0.7" />
      <rect x="64" y="72" width="32" height="2" fill="#FDE047" opacity="0.45" />

      {/* Rising Ember Sparks */}
      <rect x="24" y="16" width="2" height="2" fill="#FDE047" />
      <rect x="35" y="12" width="2" height="2" fill="#FB923C" />
      <rect x="124" y="15" width="2" height="2" fill="#FDE047" />
      <rect x="136" y="19" width="2" height="2" fill="#FB923C" />
      <rect x="78" y="20" width="2" height="2" fill="#FDE047" />
      <rect x="62" y="24" width="2" height="2" fill="#F59E0B" />
      <rect x="98" y="22" width="2" height="2" fill="#F59E0B" />

      {/* Crowd silhouettes along foreground */}
      <path d="M0,90 L0,80 L8,80 L8,78 L16,78 L16,82 L26,82 L26,77 L34,77 L34,82 L44,82 L44,79 L54,79 L54,84 L66,84 L66,80 L76,80 L76,76 L84,76 L84,82 L96,82 L96,79 L106,79 L106,83 L118,83 L118,77 L128,77 L128,81 L140,81 L140,78 L152,78 L152,82 L160,82 L160,90 Z" fill="#060D21" />
    </svg>
  );
}

export function Day2BattlefieldBanner({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 90"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel-art crossed swords arena battle for Day 2 The Battlefield"
    >
      {/* Royal navy night sky */}
      <rect x="0" y="0" width="160" height="30" fill="#040A1E" />
      <rect x="0" y="30" width="160" height="26" fill="#0B183B" />
      <rect x="0" y="56" width="160" height="34" fill="#10214D" />

      {/* Intersecting Cyan & Gold Spotlight Beams */}
      <polygon points="10,0 32,0 98,90 66,90" fill="#38BDF8" opacity="0.14" />
      <polygon points="150,0 128,0 62,90 94,90" fill="#F59E0B" opacity="0.14" />

      {/* Coliseum pillars */}
      <rect x="12" y="18" width="14" height="54" fill="#162447" />
      <rect x="14" y="18" width="4" height="54" fill="#233769" />
      <rect x="134" y="18" width="14" height="54" fill="#162447" />
      <rect x="136" y="18" width="4" height="54" fill="#233769" />
      <rect x="34" y="28" width="10" height="44" fill="#0F1C3D" />
      <rect x="116" y="28" width="10" height="44" fill="#0F1C3D" />

      {/* Arena Floor & Center Ring */}
      <rect x="0" y="66" width="160" height="24" fill="#07112B" />
      <rect x="0" y="66" width="160" height="3" fill="#38BDF8" opacity="0.45" />
      <rect x="44" y="72" width="72" height="4" fill="#38BDF8" opacity="0.3" />
      <rect x="56" y="78" width="48" height="3" fill="#F59E0B" opacity="0.35" />

      {/* Crossed Sword 1 (Cyan-Steel, bottom-left to top-right) */}
      <g fill="#E2E8F0">
        <rect x="98" y="16" width="4" height="4" />
        <rect x="94" y="20" width="6" height="4" />
        <rect x="90" y="24" width="6" height="4" />
        <rect x="86" y="28" width="6" height="4" />
        <rect x="82" y="32" width="6" height="4" />
        <rect x="78" y="36" width="6" height="4" />
        <rect x="74" y="40" width="6" height="4" />
        <rect x="70" y="44" width="6" height="4" />
        <rect x="66" y="48" width="6" height="4" />
      </g>
      {/* Sword 1 cyan blade edge */}
      <g fill="#38BDF8">
        <rect x="96" y="18" width="2" height="2" />
        <rect x="92" y="22" width="2" height="2" />
        <rect x="88" y="26" width="2" height="2" />
        <rect x="84" y="30" width="2" height="2" />
        <rect x="80" y="34" width="2" height="2" />
        <rect x="76" y="38" width="2" height="2" />
        <rect x="72" y="42" width="2" height="2" />
      </g>
      {/* Sword 1 hilt & pommel */}
      <rect x="58" y="46" width="16" height="4" fill="#F59E0B" />
      <rect x="58" y="52" width="6" height="6" fill="#475569" />
      <rect x="54" y="56" width="6" height="6" fill="#F59E0B" />

      {/* Crossed Sword 2 (Gold-Steel, bottom-right to top-left) */}
      <g fill="#F8FAFC">
        <rect x="58" y="16" width="4" height="4" />
        <rect x="60" y="20" width="6" height="4" />
        <rect x="64" y="24" width="6" height="4" />
        <rect x="68" y="28" width="6" height="4" />
        <rect x="72" y="32" width="6" height="4" />
        <rect x="76" y="36" width="6" height="4" />
        <rect x="80" y="40" width="6" height="4" />
        <rect x="84" y="44" width="6" height="4" />
        <rect x="88" y="48" width="6" height="4" />
      </g>
      {/* Sword 2 gold blade highlight */}
      <g fill="#FDE047">
        <rect x="62" y="18" width="2" height="2" />
        <rect x="66" y="22" width="2" height="2" />
        <rect x="70" y="26" width="2" height="2" />
        <rect x="74" y="30" width="2" height="2" />
        <rect x="82" y="38" width="2" height="2" />
        <rect x="86" y="42" width="2" height="2" />
      </g>
      {/* Sword 2 hilt & pommel */}
      <rect x="86" y="46" width="16" height="4" fill="#38BDF8" />
      <rect x="96" y="52" width="6" height="6" fill="#475569" />
      <rect x="100" y="56" width="6" height="6" fill="#38BDF8" />

      {/* Clash Burst at intersection */}
      <rect x="76" y="34" width="8" height="8" fill="#FFFFFF" />
      <rect x="72" y="37" width="16" height="2" fill="#B6FF33" />
      <rect x="79" y="28" width="2" height="18" fill="#FEF08A" />
      <rect x="70" y="22" width="2" height="2" fill="#FFFFFF" />
      <rect x="88" y="20" width="2" height="2" fill="#B6FF33" />
      <rect x="64" y="36" width="2" height="2" fill="#38BDF8" />
      <rect x="94" y="34" width="2" height="2" fill="#F59E0B" />
    </svg>
  );
}

export function Day3FinaleBanner({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 90"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel-art golden championship trophy stage for Day 3 The Grand Finale"
    >
      {/* Celebratory twilight-navy to warm gold horizon */}
      <rect x="0" y="0" width="160" height="24" fill="#060D21" />
      <rect x="0" y="24" width="160" height="20" fill="#101E42" />
      <rect x="0" y="44" width="160" height="14" fill="#2A2740" />
      <rect x="0" y="58" width="160" height="12" fill="#593E23" />

      {/* Converging Grand Finale Spotlights */}
      <polygon points="18,0 38,0 92,72 68,72" fill="#FDE047" opacity="0.16" />
      <polygon points="142,0 122,0 68,72 92,72" fill="#38BDF8" opacity="0.14" />
      <polygon points="72,0 88,0 100,72 60,72" fill="#B6FF33" opacity="0.1" />

      {/* Stepped Podium */}
      <rect x="0" y="70" width="160" height="20" fill="#060D21" />
      <rect x="34" y="64" width="92" height="6" fill="#1E293B" />
      <rect x="46" y="58" width="68" height="6" fill="#334155" />
      <rect x="58" y="54" width="44" height="4" fill="#F59E0B" />

      {/* Soft gold aura behind trophy */}
      <rect x="58" y="14" width="44" height="36" fill="#F59E0B" opacity="0.18" />

      {/* Golden Championship Trophy */}
      {/* Cup body */}
      <rect x="64" y="18" width="32" height="18" fill="#F59E0B" />
      <rect x="66" y="18" width="28" height="16" fill="#FACC15" />
      <rect x="68" y="20" width="6" height="12" fill="#FEF9C3" />
      <rect x="68" y="36" width="24" height="4" fill="#D97706" />
      <rect x="72" y="40" width="16" height="4" fill="#F59E0B" />
      {/* Handles */}
      <rect x="58" y="20" width="6" height="3" fill="#FACC15" />
      <rect x="56" y="23" width="3" height="8" fill="#FACC15" />
      <rect x="59" y="31" width="5" height="3" fill="#D97706" />
      <rect x="96" y="20" width="6" height="3" fill="#FACC15" />
      <rect x="101" y="23" width="3" height="8" fill="#FACC15" />
      <rect x="96" y="31" width="5" height="3" fill="#D97706" />
      {/* Stem & base */}
      <rect x="76" y="44" width="8" height="6" fill="#D97706" />
      <rect x="72" y="50" width="16" height="4" fill="#F59E0B" />
      {/* Center emblem */}
      <rect x="78" y="24" width="4" height="4" fill="#FFFBEB" />

      {/* Crown Star & Confetti Pixels */}
      <rect x="78" y="8" width="4" height="4" fill="#FEF08A" />
      <rect x="76" y="10" width="8" height="2" fill="#FEF08A" />
      <rect x="26" y="18" width="3" height="3" fill="#B6FF33" />
      <rect x="44" y="26" width="2" height="2" fill="#38BDF8" />
      <rect x="118" y="20" width="3" height="3" fill="#F59E0B" />
      <rect x="132" y="32" width="2" height="2" fill="#B6FF33" />
      <rect x="34" y="42" width="2" height="2" fill="#FDE047" />
      <rect x="124" y="46" width="3" height="2" fill="#38BDF8" />
      <rect x="16" y="34" width="2" height="2" fill="#FFFFFF" />
      <rect x="142" y="14" width="2" height="2" fill="#FEF08A" />
    </svg>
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
