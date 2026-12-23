'use client';

import React from 'react';

/**
 * Crisp retro-fantasy pixel-art treasure chest / All-Access Pass crate illustration.
 * Uses shapeRendering="crispEdges" and GPU-only 5s vertical bobbing.
 */
export function PixelPassChest({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pass-chest-bob relative mx-auto w-full max-w-[340px] select-none ${className}`}
      style={{
        filter:
          'drop-shadow(0 28px 42px rgba(4, 10, 30, 0.85)) drop-shadow(0 0 36px rgba(182, 255, 51, 0.22))',
      }}
    >
      {/* Floating ambient pixels above chest */}
      <svg
        viewBox="0 0 64 60"
        className="block h-auto w-full"
        shapeRendering="crispEdges"
        role="img"
        aria-label="Floating pixel-art treasure crate containing the NST Events All-Access Pass"
      >
        {/* Soft aura glow pixels */}
        <rect x="14" y="6" width="36" height="22" fill="#B6FF33" opacity="0.12" />
        <rect x="18" y="10" width="28" height="16" fill="#38BDF8" opacity="0.16" />

        {/* Sparkle stars above lid */}
        <rect x="12" y="10" width="2" height="2" fill="#B6FF33" />
        <rect x="26" y="4" width="2" height="2" fill="#FFFFFF" />
        <rect x="25" y="5" width="4" height="1" fill="#FEF08A" opacity="0.8" />
        <rect x="44" y="6" width="2" height="2" fill="#38BDF8" />
        <rect x="52" y="14" width="2" height="2" fill="#B6FF33" />
        <rect x="8" y="20" width="2" height="2" fill="#38BDF8" />

        {/* Glowing All-Access Pass Card peeking out of the open chest */}
        <rect x="20" y="9" width="24" height="14" fill="#040A1E" />
        <rect x="21" y="10" width="22" height="12" fill="#0E2048" />
        <rect x="21" y="10" width="22" height="2" fill="#B6FF33" />
        <rect x="23" y="14" width="8" height="2" fill="#FFFDF5" />
        <rect x="23" y="17" width="12" height="1" fill="#38BDF8" />
        <rect x="36" y="14" width="5" height="5" fill="#B6FF33" />
        <rect x="37" y="15" width="3" height="3" fill="#040A1E" />
        <rect x="38" y="16" width="1" height="1" fill="#B6FF33" />

        {/* Chest Open Lid (back inner dark recess + gold rim) */}
        <rect x="8" y="16" width="48" height="12" fill="#0B1221" />
        <rect x="10" y="18" width="44" height="8" fill="#5B3516" />
        <rect x="10" y="18" width="44" height="2" fill="#7C4A21" />
        {/* Lid outer gold bands */}
        <rect x="10" y="16" width="3" height="12" fill="#FFD166" />
        <rect x="51" y="16" width="3" height="12" fill="#FFD166" />
        <rect x="10" y="16" width="44" height="2" fill="#FFD166" />
        <rect x="12" y="18" width="1" height="10" fill="#B47618" />
        <rect x="51" y="18" width="1" height="10" fill="#B47618" />

        {/* Radiant light beam spilling between lid and box */}
        <rect x="12" y="25" width="40" height="4" fill="#B6FF33" opacity="0.52" />
        <rect x="16" y="24" width="32" height="3" fill="#E8FFB0" opacity="0.72" />
        <rect x="20" y="22" width="24" height="3" fill="#FFFFFF" opacity="0.55" />

        {/* Chest Lower Base */}
        <rect x="6" y="28" width="52" height="24" fill="#0B1221" />
        <rect x="8" y="30" width="48" height="20" fill="#6E411E" />
        {/* Wood plank stripes */}
        <rect x="8" y="34" width="48" height="2" fill="#543015" />
        <rect x="8" y="40" width="48" height="2" fill="#543015" />
        <rect x="8" y="46" width="48" height="2" fill="#46260F" />
        {/* Sunlit upper wood edge */}
        <rect x="8" y="30" width="48" height="2" fill="#935A2B" />

        {/* Navy & Cyan corner plates */}
        <rect x="8" y="28" width="6" height="22" fill="#FFD166" />
        <rect x="50" y="28" width="6" height="22" fill="#FFD166" />
        <rect x="12" y="30" width="2" height="18" fill="#D49424" />
        <rect x="50" y="30" width="2" height="18" fill="#D49424" />
        <rect x="8" y="28" width="48" height="2" fill="#FFD166" />
        <rect x="8" y="48" width="48" height="3" fill="#D49424" />
        <rect x="10" y="49" width="44" height="1" fill="#8C5D14" />

        {/* Gold rivets */}
        <rect x="10" y="32" width="1" height="1" fill="#0B1221" />
        <rect x="10" y="44" width="1" height="1" fill="#0B1221" />
        <rect x="53" y="32" width="1" height="1" fill="#0B1221" />
        <rect x="53" y="44" width="1" height="1" fill="#0B1221" />

        {/* Central Glowing Cyan/Gold Lock Clasp */}
        <rect x="27" y="27" width="10" height="12" fill="#0B1221" />
        <rect x="28" y="28" width="8" height="10" fill="#FFD166" />
        <rect x="29" y="29" width="6" height="3" fill="#FFF1B8" />
        <rect x="30" y="32" width="4" height="4" fill="#0B1221" />
        <rect x="31" y="33" width="2" height="2" fill="#38BDF8" />

        {/* Bottom ground shadow reflection bar */}
        <rect x="14" y="55" width="36" height="2" fill="#38BDF8" opacity="0.22" />
        <rect x="20" y="56" width="24" height="1" fill="#B6FF33" opacity="0.28" />
      </svg>
    </div>
  );
}
