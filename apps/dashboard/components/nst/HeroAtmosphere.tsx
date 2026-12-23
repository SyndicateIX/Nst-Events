'use client';

import React from 'react';
import { FourPointPixelStar } from './PixelArt';

/**
 * Deterministic hero sky motion layers (zero Math.random() to prevent hydration mismatch).
 * Every layer uses negative animation-delay so frame 1 is evenly populated.
 */

interface CloudSpec {
  top: string;
  width: string;
  dur: string;
  delay: string;
  opacity: number;
  variant: 0 | 1 | 2;
}

// Back layer: smaller, ~65% opacity, 70s–90s linear left-to-right drift (-12vw -> 112vw)
const BACK_CLOUDS: CloudSpec[] = [
  { top: '11%', width: '92px', dur: '76s', delay: '-6s', opacity: 0.62, variant: 0 },
  { top: '18%', width: '118px', dur: '88s', delay: '-28s', opacity: 0.66, variant: 1 },
  { top: '27%', width: '84px', dur: '72s', delay: '-46s', opacity: 0.58, variant: 2 },
  { top: '14%', width: '104px', dur: '82s', delay: '-64s', opacity: 0.65, variant: 0 },
];

// Front layer: slightly larger, ~90% opacity, 45s–60s linear left-to-right drift (-15vw -> 115vw)
const FRONT_CLOUDS: CloudSpec[] = [
  { top: '22%', width: '148px', dur: '48s', delay: '-9s', opacity: 0.88, variant: 1 },
  { top: '34%', width: '126px', dur: '58s', delay: '-27s', opacity: 0.86, variant: 2 },
  { top: '15%', width: '164px', dur: '52s', delay: '-40s', opacity: 0.92, variant: 0 },
];

function FlatPixelCloud({ width, variant }: { width: string; variant: 0 | 1 | 2 }) {
  const shapes = {
    0: (
      <svg viewBox="0 0 48 14" style={{ width, imageRendering: 'pixelated' }} className="block h-auto" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="14" y="0" width="14" height="3" fill="#FFFFFF" />
        <rect x="8" y="3" width="28" height="4" fill="#FFFFFF" />
        <rect x="36" y="5" width="8" height="4" fill="#FFFFFF" />
        <rect x="2" y="7" width="44" height="5" fill="#FFFFFF" />
        <rect x="0" y="10" width="48" height="4" fill="#FFFFFF" />
        <rect x="0" y="12" width="48" height="2" fill="#DCEFFC" />
      </svg>
    ),
    1: (
      <svg viewBox="0 0 56 16" style={{ width, imageRendering: 'pixelated' }} className="block h-auto" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="10" y="2" width="12" height="3" fill="#FFFFFF" />
        <rect x="26" y="0" width="16" height="5" fill="#FFFFFF" />
        <rect x="6" y="5" width="42" height="5" fill="#FFFFFF" />
        <rect x="0" y="10" width="56" height="6" fill="#FFFFFF" />
        <rect x="0" y="14" width="56" height="2" fill="#D5ECFB" />
      </svg>
    ),
    2: (
      <svg viewBox="0 0 40 12" style={{ width, imageRendering: 'pixelated' }} className="block h-auto" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="12" y="0" width="16" height="4" fill="#FFFFFF" />
        <rect x="4" y="4" width="32" height="4" fill="#FFFFFF" />
        <rect x="0" y="8" width="40" height="4" fill="#FFFFFF" />
        <rect x="0" y="10" width="40" height="2" fill="#DCEFFC" />
      </svg>
    ),
  };
  return shapes[variant];
}

interface BirdSpec {
  top: string;
  size: number;
  dur: string;
  delay: string;
  waveDur: string;
  flapDur: string;
  opacity: number;
}

// 6 tiny dark-slate/navy crisp pixel birds gliding across upper-left & upper-center sky
const PIXEL_BIRDS: BirdSpec[] = [
  { top: '17%', size: 12, dur: '22s', delay: '-4s', waveDur: '3.6s', flapDur: '0.52s', opacity: 0.72 },
  { top: '20%', size: 9, dur: '27s', delay: '-11s', waveDur: '4.1s', flapDur: '0.6s', opacity: 0.56 },
  { top: '13%', size: 10, dur: '24s', delay: '-18s', waveDur: '3.4s', flapDur: '0.48s', opacity: 0.62 },
  { top: '25%', size: 14, dur: '19s', delay: '-7s', waveDur: '3.8s', flapDur: '0.55s', opacity: 0.76 },
  { top: '15%', size: 8, dur: '30s', delay: '-15s', waveDur: '4.4s', flapDur: '0.64s', opacity: 0.48 },
  { top: '22%', size: 11, dur: '25s', delay: '-22s', waveDur: '3.9s', flapDur: '0.5s', opacity: 0.64 },
];

// 12 crisp 4-point white / pale-yellow pixel diamond sparkles across upper deep-blue sky
const SKY_SPARKLES = [
  { left: 9, top: 13, size: 12, dur: '3.1s', delay: '0s', fill: '#FFFFFF' },
  { left: 21, top: 9, size: 10, dur: '4.2s', delay: '-1.3s', fill: '#FEF08A' },
  { left: 33, top: 11, size: 13, dur: '3.6s', delay: '-0.6s', fill: '#FFFFFF' },
  { left: 45, top: 7, size: 9, dur: '4.8s', delay: '-2.2s', fill: '#FEF08A' },
  { left: 57, top: 14, size: 12, dur: '3.4s', delay: '-1.7s', fill: '#FFFFFF' },
  { left: 67, top: 9, size: 11, dur: '4.0s', delay: '-0.9s', fill: '#FEF08A' },
  { left: 78, top: 12, size: 14, dur: '2.8s', delay: '-2.5s', fill: '#FFFFFF' },
  { left: 89, top: 10, size: 10, dur: '4.6s', delay: '-1.1s', fill: '#FEF08A' },
  { left: 15, top: 26, size: 9, dur: '3.9s', delay: '-2.4s', fill: '#FFFFFF' },
  { left: 52, top: 25, size: 11, dur: '2.6s', delay: '-0.3s', fill: '#FEF08A' },
  { left: 85, top: 23, size: 12, dur: '3.7s', delay: '-1.9s', fill: '#FFFFFF' },
  { left: 63, top: 34, size: 9, dur: '4.4s', delay: '-3.1s', fill: '#FEF08A' },
];

const BLOSSOM_PETALS = [
  { left: 2, top: 58, size: 5, dur: '9.4s', delay: '-0.6s', opacity: 0.9, color: '#FF8BC2', driftX: '34vw', driftY: '-14vh', rot: '240deg', swayDur: '2.8s' },
  { left: 6, top: 64, size: 4, dur: '11.2s', delay: '-3.2s', opacity: 0.85, color: '#FFD1E8', driftX: '42vw', driftY: '-18vh', rot: '-210deg', swayDur: '3.1s' },
  { left: 10, top: 54, size: 6, dur: '10.6s', delay: '-1.5s', opacity: 0.88, color: '#FFFFFF', driftX: '38vw', driftY: '-10vh', rot: '300deg', swayDur: '2.6s' },
  { left: 1, top: 44, size: 5, dur: '12.4s', delay: '-5.1s', opacity: 0.8, color: '#FF9ECF', driftX: '46vw', driftY: '18vh', rot: '185deg', swayDur: '3.4s' },
  { left: 4, top: 26, size: 5, dur: '10.8s', delay: '-2.4s', opacity: 0.84, color: '#FF8BC2', driftX: '48vw', driftY: '36vh', rot: '-250deg', swayDur: '2.9s' },
  { left: 8, top: 72, size: 4, dur: '9.8s', delay: '-4.7s', opacity: 0.9, color: '#FFD1E8', driftX: '30vw', driftY: '-22vh', rot: '220deg', swayDur: '3.0s' },
  { left: 13, top: 62, size: 5, dur: '11.6s', delay: '-6.8s', opacity: 0.78, color: '#FF8BC2', driftX: '40vw', driftY: '-16vh', rot: '-190deg', swayDur: '3.3s' },
  { left: 5, top: 18, size: 4, dur: '13.2s', delay: '-1.9s', opacity: 0.72, color: '#FFFFFF', driftX: '52vw', driftY: '42vh', rot: '275deg', swayDur: '3.5s' },
  { left: 11, top: 38, size: 6, dur: '12.0s', delay: '-7.4s', opacity: 0.82, color: '#FFB3D9', driftX: '44vw', driftY: '20vh', rot: '-225deg', swayDur: '2.7s' },
  { left: 3, top: 48, size: 4, dur: '10.2s', delay: '-3.9s', opacity: 0.86, color: '#FFD1E8', driftX: '36vw', driftY: '8vh', rot: '210deg', swayDur: '3.2s' },
  { left: 15, top: 68, size: 5, dur: '11.4s', delay: '-5.5s', opacity: 0.8, color: '#FF8BC2', driftX: '38vw', driftY: '-24vh', rot: '260deg', swayDur: '2.9s' },
  { left: 9, top: 30, size: 4, dur: '13.8s', delay: '-8.2s', opacity: 0.7, color: '#FFE8F4', driftX: '56vw', driftY: '28vh', rot: '-280deg', swayDur: '3.6s' },
];

/**
 * Giant pale cream-yellow ambient sun halo with exact 8s breathing pulse
 * (scale 1 -> 1.03 -> 1, opacity 0.85 -> 1 -> 0.85).
 */
export function HeroSunRimGlow() {
  return (
    <div
      className="pointer-events-none absolute left-[23%] top-[2%] h-[62%] w-[48%] rounded-full animate-sun-pulse will-change-transform"
      style={{
        mixBlendMode: 'screen',
        background:
          'radial-gradient(circle at 50% 48%, rgba(255, 250, 214, 0.54) 0%, rgba(254, 240, 138, 0.24) 32%, rgba(137, 204, 247, 0.1) 58%, transparent 78%)',
      }}
      aria-hidden="true"
    />
  );
}

/**
 * Two depth layers of crisp flat-bottomed blocky white pixel clouds drifting left-to-right.
 */
export function HeroFloatingCloudElements() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Back cloud layer (~65% opacity, 70s–90s linear drift; fewer clouds on mobile) */}
      {BACK_CLOUDS.map((c, i) => (
        <div
          key={`back-${i}`}
          className={`hero-cloud-back absolute left-0 will-change-transform ${i >= 2 ? 'hidden md:block' : ''}`}
          style={
            {
              top: c.top,
              opacity: c.opacity,
              '--cloud-dur': c.dur,
              '--cloud-delay': c.delay,
            } as React.CSSProperties
          }
        >
          <div className={`animate-mini-bob-${(i % 3) + 5}`}>
            <FlatPixelCloud width={c.width} variant={c.variant} />
          </div>
        </div>
      ))}

      {/* Front cloud layer (~90% opacity, 45s–60s linear drift; 1 front cloud on mobile) */}
      {FRONT_CLOUDS.map((c, i) => (
        <div
          key={`front-${i}`}
          className={`hero-cloud-front absolute left-0 will-change-transform ${i >= 1 ? 'hidden md:block' : ''}`}
          style={
            {
              top: c.top,
              opacity: c.opacity,
              '--cloud-dur': c.dur,
              '--cloud-delay': c.delay,
            } as React.CSSProperties
          }
        >
          <div className={`animate-mini-bob-${((i + 1) % 3) + 5}`}>
            <FlatPixelCloud width={c.width} variant={c.variant} />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Flock of 6 crisp dark-slate/navy pixel birds gliding gently across the upper sky
 * with 2-frame SVG wing-flap sprite swap (steps(1, end)) and sine wave motion.
 */
export function HeroPixelBirds() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {PIXEL_BIRDS.map((b, i) => (
        <div
          key={i}
          className={`hero-bird-flight absolute left-0 will-change-transform ${i >= 3 ? 'hidden md:block' : ''}`}
          style={
            {
              top: b.top,
              opacity: b.opacity,
              '--bird-dur': b.dur,
              '--bird-delay': b.delay,
            } as React.CSSProperties
          }
        >
          <div
            className="hero-bird-wave will-change-transform"
            style={{ '--wave-dur': b.waveDur } as React.CSSProperties}
          >
            <div
              className="relative"
              style={{ width: `${b.size}px`, height: `${Math.round(b.size * 0.6)}px` }}
            >
              {/* Frame 1: Wings Up */}
              <svg
                viewBox="0 0 10 6"
                className="hero-bird-frame-a absolute inset-0 h-full w-full"
                style={{ '--flap-dur': b.flapDur, imageRendering: 'pixelated' } as React.CSSProperties}
                shapeRendering="crispEdges"
              >
                <rect x="0" y="0" width="2" height="2" fill="#0F2544" />
                <rect x="2" y="2" width="2" height="2" fill="#0F2544" />
                <rect x="4" y="3" width="2" height="2" fill="#0F2544" />
                <rect x="6" y="2" width="2" height="2" fill="#0F2544" />
                <rect x="8" y="0" width="2" height="2" fill="#0F2544" />
              </svg>
              {/* Frame 2: Wings Down */}
              <svg
                viewBox="0 0 10 6"
                className="hero-bird-frame-b absolute inset-0 h-full w-full"
                style={{ '--flap-dur': b.flapDur, imageRendering: 'pixelated' } as React.CSSProperties}
                shapeRendering="crispEdges"
              >
                <rect x="0" y="4" width="2" height="2" fill="#0F2544" />
                <rect x="2" y="2" width="2" height="2" fill="#0F2544" />
                <rect x="4" y="1" width="2" height="2" fill="#0F2544" />
                <rect x="6" y="2" width="2" height="2" fill="#0F2544" />
                <rect x="8" y="4" width="2" height="2" fill="#0F2544" />
              </svg>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * 12 crisp 4-point white/pale-yellow pixel diamond sparkles twinkling independently.
 */
export function HeroSkySparkles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {SKY_SPARKLES.map((s, i) => (
        <span
          key={i}
          className={`hero-sky-twinkle absolute block will-change-transform ${i >= 6 ? 'hidden md:block' : ''}`}
          style={
            {
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              '--twinkle-dur': s.dur,
              '--twinkle-delay': s.delay,
              filter: `drop-shadow(0 0 6px ${s.fill})`,
            } as React.CSSProperties
          }
        >
          <FourPointPixelStar className="h-full w-full" fill={s.fill} />
        </span>
      ))}
    </div>
  );
}

/**
 * Drifting pink pixel cherry blossom petals flowing diagonally off the bottom-left cherry tree.
 */
export function HeroBlossomPetals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {BLOSSOM_PETALS.map((p, i) => (
        <span
          key={i}
          className={`hero-petal-outer absolute block will-change-transform ${i >= 5 ? 'hidden md:block' : ''}`}
          style={
            {
              left: `${p.left}%`,
              top: `${p.top}%`,
              '--petal-dur': p.dur,
              '--petal-delay': p.delay,
              '--petal-opacity': p.opacity,
              '--petal-x': p.driftX,
              '--petal-y': p.driftY,
              '--petal-rot': p.rot,
            } as React.CSSProperties
          }
        >
          <span
            className="hero-petal-sway block will-change-transform"
            style={
              {
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                boxShadow: '0 0 6px rgba(255, 209, 232, 0.7)',
                '--sway-dur': p.swayDur,
              } as React.CSSProperties
            }
          />
        </span>
      ))}
    </div>
  );
}
