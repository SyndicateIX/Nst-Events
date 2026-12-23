'use client';

import React, { useEffect, useRef, useState } from 'react';

const TEXT_INPUT_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="range"]):not([type="color"]):not([type="file"]), textarea, select, [contenteditable="true"], [contenteditable=""], [contenteditable="plaintext-only"], [data-native-cursor]';

const INTERACTIVE_SELECTOR =
  'a[href], button:not(:disabled), [role="button"]:not([aria-disabled="true"]), summary, label[for], input[type="button"], input[type="submit"], input[type="reset"], input[type="checkbox"], input[type="radio"], .cursor-pointer';

const SPARKLE_POOL_SIZE = 12;
const SPARKLE_COLORS = ['#B6FF33', '#38E4FF', '#FFFFFF'];

function isNativeCursorTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (target.closest(TEXT_INPUT_SELECTOR)) return true;
  if (target instanceof HTMLElement && target.isContentEditable) return true;
  return false;
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest(INTERACTIVE_SELECTOR));
}

/**
 * Global desktop-only Minecraft-style 32x32 diamond sword cursor overlay.
 * - Uses crisp 32x32 PNG sprites at hotspot (2, 2) with `image-rendering: pixelated`.
 * - Tracks mouse position with zero lag via direct `translate3d` DOM writes.
 * - Switches to the enchanted lime/cyan glowing sprite over clickable elements.
 * - Plays a snappy 150ms `-22deg` sword swing and bursts 3 pixel sparkles on click.
 * - Falls back automatically to the static CSS sword cursor under `prefers-reduced-motion`
 *   and to native OS cursors on touch devices or inside text/editable inputs.
 */
export function PixelSwordCursor() {
  const [enabled, setEnabled] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLImageElement>(null);
  const sparkleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const sparkleCursorRef = useRef(0);
  const activeSwingRef = useRef<Animation | null>(null);
  const stateRef = useRef({ visible: false, hover: false, native: false });

  useEffect(() => {
    const fineHover = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      const shouldEnable = fineHover.matches && !reducedMotion.matches;
      setEnabled(shouldEnable);
      document.documentElement.classList.toggle('nst-sword-cursor-active', shouldEnable);
    };

    sync();
    fineHover.addEventListener('change', sync);
    reducedMotion.addEventListener('change', sync);
    return () => {
      fineHover.removeEventListener('change', sync);
      reducedMotion.removeEventListener('change', sync);
      document.documentElement.classList.remove('nst-sword-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const wrap = wrapRef.current;
    const sprite = spriteRef.current;
    if (!wrap || !sprite) return;

    const setVisible = (visible: boolean) => {
      stateRef.current.visible = visible;
      wrap.style.opacity = visible ? '1' : '0';
    };

    const setHover = (hover: boolean) => {
      if (stateRef.current.hover === hover) return;
      stateRef.current.hover = hover;
      sprite.src = hover
        ? '/cursors/diamond-sword-enchanted.png'
        : '/cursors/diamond-sword.png';
      wrap.dataset.hover = hover ? 'true' : 'false';
    };

    const spawnSparkles = (x: number, y: number) => {
      const count = 3;
      for (let i = 0; i < count; i += 1) {
        const idx = sparkleCursorRef.current % SPARKLE_POOL_SIZE;
        sparkleCursorRef.current += 1;
        const el = sparkleRefs.current[idx];
        if (!el) continue;

        const angle = -2.35 + (i - 1) * 0.9 + (idx % 2 === 0 ? 0.18 : -0.18);
        const dist = 14 + (idx % 3) * 7;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;

        el.style.backgroundColor = SPARKLE_COLORS[i % SPARKLE_COLORS.length];
        el.style.left = `${x - 2}px`;
        el.style.top = `${y - 2}px`;

        if (typeof el.animate === 'function') {
          el.animate(
            [
              { transform: 'translate3d(0, 0, 0) scale(1.1)', opacity: 1 },
              {
                transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(0.2)`,
                opacity: 0,
              },
            ],
            {
              duration: 280,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'none',
            },
          );
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        setVisible(false);
        return;
      }

      wrap.style.transform = `translate3d(${e.clientX - 2}px, ${e.clientY - 2}px, 0)`;

      const native = isNativeCursorTarget(e.target);
      stateRef.current.native = native;
      if (native) {
        setVisible(false);
        return;
      }

      setVisible(true);
      setHover(isInteractiveTarget(e.target));
    };

    const onMouseDown = (e: MouseEvent) => {
      if (stateRef.current.native || isNativeCursorTarget(e.target)) return;
      if (!stateRef.current.visible) return;

      activeSwingRef.current?.cancel();
      if (typeof sprite.animate === 'function') {
        activeSwingRef.current = sprite.animate(
          [
            { transform: 'rotate(0deg)' },
            { transform: 'rotate(-22deg)', offset: 0.42 },
            { transform: 'rotate(0deg)' },
          ],
          {
            duration: 150,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          },
        );
      }
      spawnSparkles(e.clientX, e.clientY);
    };

    const onMouseLeave = () => setVisible(false);
    const onBlur = () => setVisible(false);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') setVisible(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('blur', onBlur);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      activeSwingRef.current?.cancel();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('mousedown', onMouseDown);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[2147483647] overflow-hidden"
      aria-hidden="true"
    >
      {/* Pre-allocated sparkle particle pool (zero GC / zero re-renders on click) */}
      {Array.from({ length: SPARKLE_POOL_SIZE }).map((_, idx) => (
        <span
          key={idx}
          ref={(el) => {
            sparkleRefs.current[idx] = el;
          }}
          className="pointer-events-none absolute left-0 top-0 h-1 w-1 opacity-0 will-change-transform"
          style={{ boxShadow: '0 0 4px rgba(182, 255, 51, 0.85)' }}
        />
      ))}

      {/* Sword sprite positioned so top-left tip matches hotspot (2, 2) */}
      <div
        ref={wrapRef}
        data-hover="false"
        className="nst-sword-cursor-wrap pointer-events-none fixed left-0 top-0 h-8 w-8 opacity-0 will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={spriteRef}
          src="/cursors/diamond-sword.png"
          alt=""
          width={32}
          height={32}
          draggable={false}
          className="nst-sword-cursor-img block h-8 w-8 select-none will-change-transform"
        />
      </div>
    </div>
  );
}
