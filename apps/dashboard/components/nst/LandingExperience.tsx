'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import dayjs from 'dayjs';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
  Plus,
  Users,
  X,
} from 'lucide-react';
import {
  FourPointPixelStar,
  NstEventsHeroWordmark,
  PixelCloud,
  PixelNightMoon,
  PixelVoxelDivider,
} from './PixelArt';
import {
  HeroBlossomPetals,
  HeroFloatingCloudElements,
  HeroPixelBirds,
  HeroSkySparkles,
  HeroSunRimGlow,
} from './HeroAtmosphere';
import { DayScheduleBanner, SpecialEventBanner } from './DayPixelBanners';
import { PixelPassChest } from './PixelPassChest';
import { FestNavbar } from './FestNavbar';
import { FestFooter } from './FestFooter';
import { CountUpStat, ScrollReveal, Starfield } from './FestMotion';
import {
  DAY_SCHEDULE_CARDS,
  FEST_CONFIG,
  FEST_FAQS,
  PRO_SHOW_NIGHTS,
  SHOWCASE_FEST_EVENTS,
  resolveEventImage,
  type FestEventCardData,
} from './data';

/**
 * Exact snake_case shape returned by GET /v1/events/public
 * (verified against apps/api/src/modules/events/events.service.ts listPublicEvents).
 */
export interface LivePublicEventInput {
  id: string;
  slug?: string | null;
  title: string;
  description?: string | null;
  banner_url?: string | null;
  start_time?: string | null;
  end_time?: string | null;
  location_name?: string | null;
  event_type?: string | null;
  registration_type?: 'INDIVIDUAL' | 'TEAM' | string | null;
  registration_status?: string | null;
  primary_club?: {
    id: string;
    name: string;
    banner_url?: string | null;
  } | null;
}

export function LandingExperience({
  liveEvents = [],
}: {
  liveEvents?: LivePublicEventInput[];
}) {
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedEvent, setSelectedEvent] = useState<FestEventCardData | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [bannerPlaying, setBannerPlaying] = useState(true);

  // Refs for zero-rerender GPU lerped parallax, cursor trail & scroll updates
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const heroSkyRef = useRef<HTMLDivElement>(null);
  const heroForegroundRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const cursorHaloRef = useRef<HTMLDivElement>(null);
  const cursorSparkleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const recapImgRef = useRef<HTMLImageElement>(null);
  const recapSectionRef = useRef<HTMLElement>(null);

  // Horizontal scroll track ref & pointer drag state
  const eventsSectionRef = useRef<HTMLElement>(null);
  const eventsViewportRef = useRef<HTMLDivElement>(null);
  const eventsTrackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isDesktopViewport, setIsDesktopViewport] = useState(false);
  const [maxTranslateX, setMaxTranslateX] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const isScrollLinkedActive = isDesktopViewport && !prefersReducedMotion && maxTranslateX > 0;

  const showToast = (msg: string) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // GPU-accelerated scroll, smooth-lerped mouse-move parallax & cursor-reactive halo/sparkle trail
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHoverFine =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine) and (hover: hover)').matches;

    let rafId: number | null = null;
    let lastScrolled = false;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let scrollActive = true;

    // Cursor halo & trailing pixel sparkles state (hero-local coordinates)
    let pointerInsideHero = false;
    let cursorX = 0;
    let cursorY = 0;
    let haloX = 0;
    let haloY = 0;
    let haloOpacity = 0;
    const SPARKLE_LAGS = [0.22, 0.16, 0.12, 0.085, 0.06];
    const sparklePos = SPARKLE_LAGS.map(() => ({ x: 0, y: 0 }));

    const applyTransforms = () => {
      const y = window.scrollY || 0;
      const vh = window.innerHeight || 800;
      const heroRect = heroSectionRef.current?.getBoundingClientRect();
      const heroBottom = heroRect ? heroRect.bottom : Math.max(vh - y, 0);
      const nextScrolled = heroBottom <= 92;
      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }

      if (prefersReduced) return;

      // Smooth lerp toward target cursor coordinates
      const dx = targetX - curX;
      const dy = targetY - curY;
      curX += dx * 0.08;
      curY += dy * 0.08;

      // 1. Sky clouds, sparkles & pixel birds (-10px X, -6px Y)
      if (heroSkyRef.current) {
        heroSkyRef.current.style.transform = `translate3d(${curX * -10}px, ${curY * -6 + Math.min(y * 0.06, 42)}px, 0)`;
      }
      // 2. Floating castle island & sun halo plane (-18px X, -10px Y, scale 1.07 prevents edge gaps)
      if (heroBgRef.current) {
        const bgY = Math.min(y * 0.12, 86);
        heroBgRef.current.style.transform = `translate3d(${curX * -18}px, ${bgY + curY * -10}px, 0) scale(1.07)`;
      }
      // 3. Foreground blossom petals & depth glow (+22px X, +12px Y — no raster duplicate ghosting)
      if (heroForegroundRef.current) {
        const fgScrollY = Math.min(y * 0.24, 150);
        heroForegroundRef.current.style.transform = `translate3d(${curX * 22}px, ${curY * 12 - fgScrollY}px, 0)`;
      }
      // 4. Right-side NST EVENTS stack (+8px X, +5px Y + scroll-linked upward fade)
      if (heroContentRef.current) {
        const scrollRatio = Math.min(Math.max(y / (vh * 0.72), 0), 1);
        const scrollLift = Math.min(y * 0.2, 110);
        heroContentRef.current.style.transform = `translate3d(${curX * 8}px, ${curY * 5 - scrollLift}px, 0)`;
        heroContentRef.current.style.opacity = `${Math.max(0, 1 - scrollRatio * 0.95)}`;
      }
      // 5. Cursor-reactive radial light halo & staggered pixel sparkle trail
      const targetHaloOpacity = pointerInsideHero ? 1 : 0;
      const dHaloO = targetHaloOpacity - haloOpacity;
      haloOpacity += dHaloO * 0.12;
      const dHaloX = cursorX - haloX;
      const dHaloY = cursorY - haloY;
      haloX += dHaloX * 0.14;
      haloY += dHaloY * 0.14;

      if (cursorHaloRef.current) {
        cursorHaloRef.current.style.transform = `translate3d(${haloX - 120}px, ${haloY - 120}px, 0)`;
        cursorHaloRef.current.style.opacity = `${(haloOpacity * 0.55).toFixed(3)}`;
      }

      let trailMoving = Math.abs(dHaloX) > 0.3 || Math.abs(dHaloY) > 0.3 || Math.abs(dHaloO) > 0.005;
      for (let i = 0; i < SPARKLE_LAGS.length; i += 1) {
        const pt = sparklePos[i];
        const sx = cursorX - pt.x;
        const sy = cursorY - pt.y;
        pt.x += sx * SPARKLE_LAGS[i];
        pt.y += sy * SPARKLE_LAGS[i];
        const el = cursorSparkleRefs.current[i];
        if (el) {
          const speed = Math.min(Math.hypot(sx, sy) / 28, 1);
          const scale = 0.55 + (1 - i * 0.12) * 0.55 * (0.4 + speed * 0.6);
          const alpha = haloOpacity * (0.85 - i * 0.14) * (0.35 + speed * 0.65);
          el.style.transform = `translate3d(${pt.x - 6}px, ${pt.y - 6}px, 0) scale(${scale.toFixed(3)})`;
          el.style.opacity = `${alpha.toFixed(3)}`;
        }
        if (Math.abs(sx) > 0.4 || Math.abs(sy) > 0.4) trailMoving = true;
      }

      // 6. Headliner concert banner vertical parallax
      if (recapImgRef.current && recapSectionRef.current) {
        const rect = recapSectionRef.current.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          const progress = (vh - rect.top) / (vh + rect.height);
          const offset = (progress - 0.5) * 56;
          recapImgRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.12)`;
        }
      }

      if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002 || trailMoving || scrollActive) {
        scrollActive = false;
        rafId = window.requestAnimationFrame(applyTransforms);
      } else {
        rafId = null;
      }
    };

    const kick = () => {
      scrollActive = true;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyTransforms);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced || e.pointerType !== 'mouse') return;
      const w = window.innerWidth || 1440;
      const h = window.innerHeight || 900;
      targetX = (e.clientX / w - 0.5) * 2;
      targetY = (e.clientY / h - 0.5) * 2;

      const heroEl = heroSectionRef.current;
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        const inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;
        if (inside) {
          const lx = e.clientX - rect.left;
          const ly = e.clientY - rect.top;
          if (!pointerInsideHero) {
            haloX = lx;
            haloY = ly;
            sparklePos.forEach((pt) => {
              pt.x = lx;
              pt.y = ly;
            });
          }
          cursorX = lx;
          cursorY = ly;
        }
        pointerInsideHero = inside;
      }
      kick();
    };

    const onDocumentLeave = () => {
      pointerInsideHero = false;
      kick();
    };

    kick();
    window.addEventListener('scroll', kick, { passive: true });
    if (canHoverFine && !prefersReduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('mouseleave', onDocumentLeave);
    }
    return () => {
      window.removeEventListener('scroll', kick);
      if (canHoverFine && !prefersReduced) {
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('mouseleave', onDocumentLeave);
      }
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Magnetic pull (±4px toward cursor + -3px hover lift) on Hero primary & secondary CTAs
  const handleMagneticMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(pointer: fine) and (hover: hover)').matches
    ) {
      return;
    }
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const tx = Math.max(-4, Math.min(4, nx * 4));
    const ty = Math.max(-4, Math.min(4, ny * 4)) - 3;
    el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
  };

  const handleMagneticLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = '';
  };

  // Track responsive desktop breakpoint (>= 768px) for scroll-linked horizontal track
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktopViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Scroll-linked horizontal translation for desktop Events track
  const { scrollYProgress } = useScroll({
    target: eventsSectionRef,
    offset: ['start start', 'end end'],
  });
  const trackX = useTransform(scrollYProgress, [0, 1], [0, -maxTranslateX]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!isScrollLinkedActive) return;
    setCanScrollLeft(latest > 0.01);
    setCanScrollRight(latest < 0.99);
  });

  // Dynamic horizontal travel distance calculation (scrollWidth - clientWidth)
  const syncTrackButtons = () => {
    const el = eventsTrackRef.current;
    const viewport = eventsViewportRef.current;
    if (!el) return;

    if (isDesktopViewport && !prefersReducedMotion && viewport) {
      const distance = Math.max(0, el.scrollWidth - viewport.clientWidth);
      setMaxTranslateX(distance);
      const progress = scrollYProgress.get();
      setCanScrollLeft(distance > 0 && progress > 0.01);
      setCanScrollRight(distance > 0 && progress < 0.99);
      return;
    }

    setMaxTranslateX(0);
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    syncTrackButtons();
    window.addEventListener('resize', syncTrackButtons);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(syncTrackButtons);
      if (eventsTrackRef.current) observer.observe(eventsTrackRef.current);
      if (eventsViewportRef.current) observer.observe(eventsViewportRef.current);
    }

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(syncTrackButtons).catch(() => {});
    }

    return () => {
      window.removeEventListener('resize', syncTrackButtons);
      observer?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liveEvents.length, isDesktopViewport, prefersReducedMotion]);

  const scrollEventsBy = (dir: -1 | 1) => {
    if (isScrollLinkedActive && eventsSectionRef.current) {
      const sectionTop =
        window.scrollY + eventsSectionRef.current.getBoundingClientRect().top;
      const currentOffset = scrollYProgress.get() * maxTranslateX;
      const step = 364; // 340px card + 24px gap
      const nextOffset = Math.max(0, Math.min(maxTranslateX, currentOffset + dir * step));
      window.scrollTo({ top: sectionTop + nextOffset, behavior: 'smooth' });
      return;
    }

    const el = eventsTrackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.72, 320);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const onTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isScrollLinkedActive || e.pointerType !== 'mouse') return;
    const el = eventsTrackRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const onTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isScrollLinkedActive) return;
    const state = dragStateRef.current;
    const el = eventsTrackRef.current;
    if (!state.active || !el) return;
    const dx = e.clientX - state.startX;
    if (Math.abs(dx) > 5) state.moved = true;
    el.scrollLeft = state.scrollLeft - dx;
  };

  const onTrackPointerUp = () => {
    dragStateRef.current.active = false;
  };

  // Modal Escape key + body scroll lock
  useEffect(() => {
    if (!selectedEvent) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEvent(null);
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedEvent]);

  const hasLiveEvents = liveEvents.length > 0;

  const eventCards: FestEventCardData[] = useMemo(() => {
    if (!hasLiveEvents) return SHOWCASE_FEST_EVENTS;

    return liveEvents.slice(0, 8).map((ev) => {
      const visual = resolveEventImage(ev.event_type);
      const isTeam = (ev.registration_type || '').toUpperCase() === 'TEAM';
      const formattedDate = ev.start_time ? dayjs(ev.start_time).format('DD MMM • HH:mm') : undefined;
      const statusLabel = ev.registration_status
        ? ev.registration_status.replace(/_/g, ' ')
        : 'PUBLISHED';

      return {
        id: ev.id,
        slug: ev.slug || undefined,
        title: ev.title,
        categoryLabel: (ev.event_type || 'OTHER').toUpperCase(),
        format: isTeam ? 'TEAM' : 'SOLO',
        description:
          ev.description ||
          'Verified campus event at Newton School of Technology, Pune. Open for institutional registration.',
        imageSrc: ev.banner_url || visual.src,
        imageAlt: ev.banner_url ? ev.title : visual.alt,
        footerLabel: formattedDate || statusLabel,
        accentHex: visual.accent,
        venue: ev.location_name || 'ADYPU Campus, Pune',
        dateLabel: formattedDate,
        clubName: ev.primary_club?.name,
        registrationStatus: statusLabel,
        isLiveBackendEvent: true,
      };
    });
  }, [hasLiveEvents, liveEvents]);

  return (
    <div className="nst-pixel-theme min-h-screen w-full overflow-x-clip flex flex-col bg-[#040A1E]">
      {/* Accessible Skip Link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#B6FF33] focus:px-4 focus:py-2 focus:font-editorial focus:text-xs focus:font-bold focus:text-[#060D21]"
      >
        Skip to content
      </a>

      {/* 2. Navbar (Two-State Scroll Morph at scrollY > 80) */}
      <FestNavbar scrolled={scrolled} onNotice={showToast} />

      <main id="main" className="flex-1">
        {/* ================================================================
            3. HERO SECTION (100vh FULL-BLEED VOXEL NST-KIT ARTWORK — /hero-bg.png?v=3)
            ================================================================ */}
        <section
          ref={heroSectionRef}
          className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden pt-[72px] md:pt-[80px] lg:pt-[84px]"
          style={{
            background: 'linear-gradient(180deg, #1F4EA3 0%, #3A8EE6 55%, #89CCF7 100%)',
          }}
        >
          {/* Full-bleed clean voxel daytime landscape (28% center on mobile keeps castle + NST kid visible) */}
          <div
            ref={heroBgRef}
            className="nst-hero-bg-layer pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transform: 'translate3d(0, 0, 0) scale(1.07)',
              backgroundImage: "url('/hero-bg.png?v=3')",
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
            }}
            aria-hidden="true"
          >
            {/* Gentle 8s breathing sun halo aligned behind the castle sun disc */}
            <HeroSunRimGlow />
          </div>

          {/* Mobile-only subtle radial dark-navy scrim strictly behind centered text for crisp contrast */}
          <div
            className="pointer-events-none absolute inset-0 z-[5] md:hidden"
            style={{
              background:
                'radial-gradient(ellipse 88% 70% at 50% 52%, rgba(4, 10, 30, 0.62) 0%, rgba(4, 10, 30, 0.28) 58%, transparent 88%)',
            }}
            aria-hidden="true"
          />

          {/* Sky / stars / layered drifting clouds / pixel birds (-10px parallax) */}
          <div
            ref={heroSkyRef}
            className="pointer-events-none absolute inset-0 will-change-transform"
            aria-hidden="true"
          >
            <HeroSkySparkles />
            <HeroFloatingCloudElements />
            <HeroPixelBirds />
          </div>

          {/* Foreground blossom petals & warm sunlit edge depth (+22px parallax, zero duplicate-raster ghosting) */}
          <div
            ref={heroForegroundRef}
            className="pointer-events-none absolute inset-0 will-change-transform"
            aria-hidden="true"
          >
            <div
              className="absolute -left-[8%] bottom-[-6%] h-[46%] w-[36%] rounded-full opacity-25"
              style={{
                mixBlendMode: 'screen',
                background:
                  'radial-gradient(circle at 42% 65%, rgba(255, 209, 232, 0.52) 0%, rgba(182, 255, 51, 0.14) 48%, transparent 75%)',
              }}
            />
            <HeroBlossomPetals />
          </div>

          {/* Cursor-reactive soft light halo + staggered pixel sparkle trail (desktop hover only) */}
          <div className="pointer-events-none absolute inset-0 z-[6] hidden overflow-hidden md:block" aria-hidden="true">
            <div
              ref={cursorHaloRef}
              className="hero-cursor-halo absolute left-0 top-0 h-[240px] w-[240px] rounded-full will-change-transform"
              style={{
                opacity: 0,
                mixBlendMode: 'screen',
                background:
                  'radial-gradient(circle, rgba(255, 255, 255, 0.42) 0%, rgba(182, 255, 51, 0.2) 32%, rgba(56, 189, 248, 0.14) 58%, transparent 76%)',
              }}
            />
            {[
              { size: 13, fill: '#FFFFFF' },
              { size: 11, fill: '#B6FF33' },
              { size: 10, fill: '#FEF08A' },
              { size: 9, fill: '#38BDF8' },
              { size: 8, fill: '#FFD1E8' },
            ].map((sp, idx) => (
              <span
                key={idx}
                ref={(el) => {
                  cursorSparkleRefs.current[idx] = el;
                }}
                className="hero-cursor-sparkle absolute left-0 top-0 block will-change-transform"
                style={{
                  width: `${sp.size}px`,
                  height: `${sp.size}px`,
                  opacity: 0,
                  filter: `drop-shadow(0 0 6px ${sp.fill})`,
                }}
              >
                <FourPointPixelStar className="h-full w-full" fill={sp.fill} />
              </span>
            ))}
          </div>

          {/* Right-Side Hero Content Stack (centered with scrim on mobile, balanced right column on md+) */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 items-center px-5 py-12 sm:px-8 md:py-16 lg:px-12">
            <div
              ref={heroContentRef}
              className="mx-auto flex w-full max-w-[460px] flex-col items-center text-center will-change-transform md:ml-auto md:mr-0 md:w-[50%] md:max-w-[430px] lg:w-[48%] lg:max-w-[580px]"
            >
              {/* Eyebrow — NO pill box */}
              <p className="hero-reveal-eyebrow font-editorial mb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-white drop-shadow-[0_2px_6px_rgba(4,15,40,0.55)] sm:text-[11px]">
                {FEST_CONFIG.eyebrow}
              </p>

              {/* Bold 3D Blocky/Retro-Pixel NST EVENTS Wordmark (cream-to-lime-green) */}
              <h1 className="hero-reveal-wordmark w-full max-w-[520px] sm:max-w-[600px]">
                <NstEventsHeroWordmark text={FEST_CONFIG.name} />
              </h1>

              {/* Tagline */}
              <p className="hero-reveal-meta font-editorial mt-2 text-xs font-bold uppercase tracking-[0.25em] text-white drop-shadow-[0_2px_8px_rgba(4,15,40,0.55)] sm:text-[13px]">
                {FEST_CONFIG.heroTagline}
              </p>

              {/* Thin Horizontal Divider with Centered 4-Point White Pixel Diamond/Star */}
              <div
                className="hero-reveal-meta my-5 flex w-48 items-center justify-center gap-3 sm:w-60"
                aria-hidden="true"
              >
                <span className="h-px flex-1 bg-white/45" />
                <FourPointPixelStar
                  className="h-3.5 w-3.5 shrink-0 drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                  fill="#FFFFFF"
                />
                <span className="h-px flex-1 bg-white/45" />
              </div>

              {/* Title + Location / Date */}
              <div className="hero-reveal-meta font-editorial flex flex-col items-center gap-1.5 drop-shadow-[0_2px_8px_rgba(4,15,40,0.55)]">
                <span className="text-base font-extrabold uppercase tracking-[0.22em] text-white sm:text-lg">
                  {FEST_CONFIG.edition}
                </span>
                <span className="text-sm font-medium tracking-[0.04em] text-white/90 sm:text-base">
                  {FEST_CONFIG.heroDateLocation}
                </span>
              </div>

              {/* Dual CTA Row (stacked 48px touch targets on mobile, side-by-side on sm+) */}
              <div className="hero-reveal-ctas mt-7 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
                <Link
                  href="/login"
                  onPointerMove={handleMagneticMove}
                  onPointerLeave={handleMagneticLeave}
                  className="nst-btn-primary min-h-[48px] w-full px-7 py-3.5 text-sm font-extrabold tracking-widest sm:w-auto sm:px-8"
                >
                  REGISTER
                </Link>
                <a
                  href="#events"
                  onPointerMove={handleMagneticMove}
                  onPointerLeave={handleMagneticLeave}
                  className="nst-btn-explore-day group min-h-[48px] w-full px-7 py-3.5 text-sm font-extrabold tracking-widest sm:w-auto sm:px-8"
                >
                  EXPLORE EVENTS
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[6px]" />
                </a>
              </div>

              {/* Bottom Cue with thin underline */}
              <Link
                href="/student/events"
                className="hero-reveal-cue font-editorial group mt-6 inline-flex items-center gap-2 border-b border-white/50 pb-1 text-[11px] font-bold uppercase tracking-[0.22em] text-white drop-shadow-[0_2px_8px_rgba(4,15,40,0.55)] transition-colors hover:border-[#B6FF33] hover:text-[#B6FF33]"
              >
                <span>{FEST_CONFIG.heroScheduleCue}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[5px]" />
              </Link>
            </div>
          </div>
        </section>

        {/* Clean 2-tone stepped transition from Hero ocean to Warm Cream */}
        <PixelVoxelDivider from="#2D6EB4" to="#F7F5EE" />

        {/* ================================================================
            1. LIGHT EDITORIAL ABOUT & STATS SECTION (Warm Cream #F7F5EE)
            ================================================================ */}
        <section
          id="campus"
          className="nst-cream-section relative bg-[#F7F5EE] text-[#0B1221] nst-dots-paper py-20 sm:py-28 scroll-mt-[84px]"
          style={{ backgroundColor: '#F7F5EE', color: '#0B1221' }}
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
            <ScrollReveal>
              <h2 className="font-editorial max-w-4xl text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0B1221] sm:text-5xl lg:text-[64px]">
                NST Events runs{' '}
                <span className="font-pixel-display text-[1.14em] font-normal tracking-[0.02em] text-[#0B1221] underline decoration-[#B6FF33] decoration-[6px] underline-offset-[6px]">
                  all year
                </span>{' '}
                in 2026.
              </h2>
            </ScrollReveal>

            <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-12">
              {/* Left Column: Framed CAMPUS GUIDE card (avatar + badge + quote + intro) */}
              <ScrollReveal delayMs={80}>
                <div className="w-full max-w-lg rounded-none border-[3px] border-[#BCAE93] bg-[#EFEADB] p-5 shadow-[4px_4px_0px_0px_#0B1B3B] sm:p-7 lg:p-8">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-none border-2 border-[#BCAE93] bg-[#F7F5EE] sm:h-[72px] sm:w-[72px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={FEST_CONFIG.guide.avatarSrc}
                        alt="Pixel art Campus Guide character avatar"
                        className="h-full w-full object-cover [image-rendering:pixelated]"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="font-pixel-hud inline-block bg-[#0B1221] px-2 py-0.5 text-[9px] text-[#B6FF33]">
                        {FEST_CONFIG.guide.badge}
                      </span>
                      <p className="font-editorial mt-2 text-sm font-bold text-[#0B1221] sm:text-[15px]">
                        {FEST_CONFIG.guide.quote}
                      </p>
                    </div>
                  </div>

                  <p className="font-editorial mt-5 text-base leading-[1.7] text-[#1E293B] sm:mt-6 sm:text-[17px]">
                    {FEST_CONFIG.guide.intro}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link
                    href="/student/campus/discover"
                    className="font-editorial group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B1221] transition-colors hover:text-[#0284C7]"
                  >
                    BROWSE EVENTS
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/student/campus/clubs"
                    className="font-editorial group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#334155] transition-colors hover:text-[#0B1221]"
                  >
                    CAMPUS CLUBS
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </ScrollReveal>

              {/* Right Column: Framed Campus Showcase Photo + Caption Strip */}
              <ScrollReveal delayMs={160}>
                <div className="group overflow-hidden border border-slate-300/80 bg-[#EFECE3] shadow-[0_24px_56px_-28px_rgba(4,10,30,0.22)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#BCAE93] hover:shadow-[4px_4px_0px_0px_#0B1B3B]">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F5EE]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/campus-adypu-isometric.jpg"
                      alt="Isometric pixel-art illustration of the ADYPU Pune campus courtyard"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div
                    className="flex items-center justify-between border-t border-slate-300/80 bg-[#F7F5EE] px-5 py-3.5 transition-colors duration-300 group-hover:border-[#BCAE93]"
                    style={{ backgroundColor: '#F7F5EE' }}
                  >
                    <span className="font-editorial text-[11px] font-bold uppercase tracking-[0.2em] text-[#0B1221]">
                      OUR PUNE CAMPUS
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#334155]">
                      {FEST_CONFIG.city.toUpperCase()}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Bottom 5-Column Stats Bar with Thin Light Borders */}
            <ScrollReveal className="mt-12 border-t border-slate-300/80 pt-8 sm:mt-16 sm:pt-10 lg:mt-20" delayMs={200}>
              <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-0 lg:gap-y-0 lg:divide-x lg:divide-slate-300/80">
                {FEST_CONFIG.stats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`flex flex-col py-1 ${
                      idx === 0 ? 'lg:pr-6' : idx === FEST_CONFIG.stats.length - 1 ? 'lg:pl-6' : 'lg:px-6'
                    }`}
                  >
                    <CountUpStat
                      target={stat.value}
                      suffix={stat.suffix}
                      className="font-editorial text-3xl font-extrabold leading-none tracking-[-0.03em] text-[#0B1221] sm:text-4xl lg:text-5xl"
                    />
                    <span className="font-editorial mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#334155] sm:mt-2.5 sm:text-[11px] sm:tracking-[0.2em]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Clean 2-tone transition: Warm Cream -> Deep Navy */}
        <div className="relative bg-[#040A1E]">
          <PixelVoxelDivider from="#F7F5EE" to="#040A1E" flip />
          <div
            className="pointer-events-none absolute right-[8%] top-[24px] z-0 h-20 w-20 sm:h-24 sm:w-24"
            aria-hidden="true"
          >
            <div className="fest-pixel-moon h-full w-full rounded-full opacity-90">
              <PixelNightMoon className="h-full w-full" />
            </div>
          </div>
        </div>

        {/* ================================================================
            2. DEEP NAVY EVENTS HORIZONTAL SCROLL TRACK (#040A1E)
            ================================================================ */}
        <section
          ref={eventsSectionRef}
          id="events"
          className="nst-navy-section relative overflow-x-clip bg-[#040A1E] text-white scroll-mt-[84px]"
          style={{
            backgroundColor: '#040A1E',
            color: '#FFFFFF',
            height: isScrollLinkedActive ? `calc(100vh + ${maxTranslateX}px)` : undefined,
          }}
        >
          <div
            className={
              isScrollLinkedActive
                ? 'sticky top-0 flex min-h-screen flex-col justify-center overflow-hidden py-16 sm:py-20'
                : 'relative overflow-hidden py-20 sm:py-28'
            }
          >
            <Starfield density="full" className="opacity-70" />

            {/* Subtle drifting night clouds (hidden on narrow mobile for 60fps battery savings) */}
            <div className="pointer-events-none absolute left-[6%] top-12 hidden w-32 opacity-20 md:block" aria-hidden="true">
              <div className="animate-nst-drift" style={{ '--dur': '38s' } as React.CSSProperties}>
                <PixelCloud className="h-auto w-full" fill="#1E3563" shade="#071333" highlight="#38BDF8" />
              </div>
            </div>
            <div className="pointer-events-none absolute right-[10%] top-28 hidden w-28 opacity-15 md:block" aria-hidden="true">
              <div className="animate-nst-drift" style={{ '--dur': '46s', '--delay': '-12s' } as React.CSSProperties}>
                <PixelCloud className="h-auto w-full" fill="#172C54" shade="#040A1E" highlight="#38BDF8" />
              </div>
            </div>

            <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10">
              <ScrollReveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2 className="font-editorial text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-5xl">
                    Events
                  </h2>
                  {!hasLiveEvents && (
                    <p className="font-mono mt-2 text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                      CAMPUS HIGHLIGHTS PREVIEW
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <div className="hidden items-center gap-2 sm:flex">
                    <button
                      type="button"
                      onClick={() => scrollEventsBy(-1)}
                      disabled={!canScrollLeft}
                      aria-label="Scroll events left"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/18 bg-[#0B1633] text-white transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollEventsBy(1)}
                      disabled={!canScrollRight}
                      aria-label="Scroll events right"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/18 bg-[#0B1633] text-white transition-colors hover:border-[#B6FF33] hover:text-[#B6FF33] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <Link
                    href="/student/campus/discover"
                    className="font-editorial group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#B6FF33] transition-colors hover:text-white"
                  >
                    ALL EVENTS
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </ScrollReveal>

              {/* Scroll-linked horizontal track on desktop, native snap strip on mobile/reduced-motion */}
              <div ref={eventsViewportRef} className={isScrollLinkedActive ? 'overflow-x-clip' : undefined}>
                <motion.div
                  ref={eventsTrackRef}
                  style={isScrollLinkedActive ? { x: trackX } : undefined}
                  onScroll={isScrollLinkedActive ? undefined : syncTrackButtons}
                  onPointerDown={onTrackPointerDown}
                  onPointerMove={onTrackPointerMove}
                  onPointerUp={onTrackPointerUp}
                  onPointerLeave={onTrackPointerUp}
                  className={
                    isScrollLinkedActive
                      ? 'flex w-max flex-nowrap gap-6 pb-4 will-change-transform'
                      : 'nst-events-track no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-4 snap-x snap-mandatory cursor-grab active:cursor-grabbing md:mx-0 md:gap-6 md:px-0'
                  }
                >
                {eventCards.map((ev) => {
                  const svgBanner = !ev.isLiveBackendEvent ? (
                    <SpecialEventBanner id={ev.id} />
                  ) : null;
                  const liveHref = ev.isLiveBackendEvent
                    ? ev.slug
                      ? `/event/${ev.slug}`
                      : `/student/events/${ev.id}`
                    : null;

                  const cardInner = (
                    <>
                      {/* Top Artwork Thumbnail (aspect-[16/10]) with Top-Right Dark Badge */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#040A1E]">
                        {ev.imageSrc ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={ev.imageSrc}
                            alt={ev.imageAlt}
                            draggable={false}
                            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                          />
                        ) : svgBanner ? (
                          <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                            {svgBanner}
                          </div>
                        ) : null}
                        <span
                          className={`font-pixel-hud absolute right-3 top-3 inline-flex items-center gap-1.5 border bg-[#040A1E]/90 px-2.5 py-1 text-[9px] backdrop-blur-sm ${
                            ev.format === 'TEAM'
                              ? 'border-[#B6FF33]/50 text-[#B6FF33]'
                              : 'border-[#38BDF8]/50 text-[#38BDF8]'
                          }`}
                        >
                          <span
                            className="h-1.5 w-1.5"
                            style={{ backgroundColor: ev.format === 'TEAM' ? '#B6FF33' : '#38BDF8' }}
                            aria-hidden="true"
                          />
                          {ev.format}
                        </span>
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col p-5">
                        <span
                          className="font-editorial text-[10px] font-bold uppercase tracking-[0.2em]"
                          style={{ color: ev.accentHex }}
                        >
                          {ev.categoryLabel}
                        </span>

                        <h3 className="font-editorial mt-2 text-lg font-bold leading-snug tracking-[-0.015em] text-white transition-colors group-hover:text-[#B6FF33]">
                          {ev.title}
                        </h3>

                        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#CBD5E1]">
                          {ev.description}
                        </p>

                        {/* Bottom Footer Row: Prize Pool in Lime Green + Square Outlined Arrow Button */}
                        <div className="mt-auto pt-5">
                          <div className="flex items-center justify-between gap-3 border-t border-white/15 pt-3.5">
                            <span
                              className={`font-editorial text-[11px] font-extrabold uppercase tracking-[0.1em] ${
                                ev.isLiveBackendEvent ? 'text-white' : 'text-[#B6FF33]'
                              }`}
                            >
                              {ev.footerLabel}
                            </span>
                            <span
                              className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/28 text-white transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#B6FF33] group-hover:bg-[#B6FF33] group-hover:text-[#040A1E]"
                              aria-hidden="true"
                            >
                              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </>
                  );

                  return (
                    <div
                      key={ev.id}
                      className="nst-event-slide w-[270px] sm:w-[300px] md:w-[340px] shrink-0 snap-start"
                    >
                      {liveHref ? (
                        <Link
                          href={liveHref}
                          draggable={false}
                          onClick={(e) => {
                            if (dragStateRef.current.moved) {
                              e.preventDefault();
                              dragStateRef.current.moved = false;
                            }
                          }}
                          className="fest-event-card group flex h-full w-full flex-col overflow-hidden border border-white/15 bg-[#071333] text-left"
                          style={{ backgroundColor: '#071333' }}
                        >
                          {cardInner}
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            if (dragStateRef.current.moved) {
                              dragStateRef.current.moved = false;
                              return;
                            }
                            setSelectedEvent(ev);
                          }}
                          className="fest-event-card group flex h-full w-full cursor-pointer flex-col overflow-hidden border border-white/15 bg-[#071333] text-left"
                          style={{ backgroundColor: '#071333' }}
                        >
                          {cardInner}
                        </button>
                      )}
                    </div>
                  );
                })}
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Clean 2-tone transition: Deep Navy -> Warm Cream */}
        <PixelVoxelDivider from="#040A1E" to="#F7F5EE" />

        {/* ================================================================
            DAY 0 TO DAY 3 SCHEDULE STRIP (Warm Cream #F7F5EE)
            ================================================================ */}
        <section
          id="schedule"
          className="nst-cream-section relative bg-[#F7F5EE] text-[#0B1221] nst-dots-paper py-20 sm:py-28 scroll-mt-[84px]"
          style={{ backgroundColor: '#F7F5EE', color: '#0B1221' }}
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
            <ScrollReveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-editorial text-4xl font-extrabold tracking-[-0.035em] text-[#111827] sm:text-5xl">
                  Day 0 to Day 3
                </h2>
              </div>
              <Link
                href="/student/events"
                className="font-editorial group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#081330] transition-colors hover:text-[#0284C7]"
              >
                FULL SCHEDULE
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </ScrollReveal>

            <motion.div
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
              initial={prefersReducedMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.08,
                  },
                },
              }}
            >
              {DAY_SCHEDULE_CARDS.map((day) => (
                <motion.div
                  key={day.id}
                  className="h-full"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  <Link
                    href="/student/campus/discover"
                    className="fest-day-card group flex h-full flex-col overflow-hidden"
                  >
                    {/* Crisp Pixel-Art Banner */}
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#040A1E]">
                      <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                        <DayScheduleBanner id={day.id} />
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col p-5">
                      <span className="font-editorial text-[10px] font-bold uppercase tracking-[0.2em] text-[#4B5563]">
                        {day.eyebrow}
                      </span>

                      <h3 className="font-editorial mt-2 text-xl font-extrabold tracking-[-0.02em] text-[#111827]">
                        {day.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#4B5563]">
                        {day.summary}
                      </p>

                      {/* Bottom Hairline Divider + Session Count */}
                      <div className="mt-auto pt-5">
                        <div className="flex items-center justify-between border-t border-[#111827]/14 pt-3.5">
                          <span className="font-editorial text-[11px] font-bold uppercase tracking-[0.16em] text-[#081330]">
                            {day.sessionsLabel}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#4B5563] transition-transform duration-200 group-hover:translate-x-[5px] group-hover:text-[#081330]" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Clean 2-tone transition: Warm Cream -> Dark Navy Headliner */}
        <PixelVoxelDivider from="#F7F5EE" to="#040A1E" flip />

        {/* Atmospheric Headliner Showcase Banner */}
        <section
          ref={recapSectionRef}
          aria-label="Headliner concert showcase"
          className="relative z-10 flex h-[54vh] min-h-[360px] max-h-[560px] w-full items-end overflow-hidden bg-[#040A1E]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={recapImgRef}
            src={FEST_CONFIG.headliner.imageSrc}
            alt={FEST_CONFIG.headliner.imageAlt}
            className={`absolute inset-0 h-full w-full object-cover object-center will-change-transform transition-opacity duration-500 ${
              bannerPlaying ? 'opacity-100' : 'opacity-70'
            }`}
            style={{ transform: 'translate3d(0, 0, 0) scale(1.12)' }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 75% at 72% 35%, rgba(56,189,248,0.32) 0%, rgba(124,58,237,0.28) 48%, rgba(4,10,30,0.88) 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(4,10,30,0.45) 0%, rgba(4,10,30,0.18) 38%, rgba(4,10,30,0.92) 100%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1360px] items-end justify-between gap-6 px-5 pb-10 sm:px-8 sm:pb-12 lg:px-12 lg:pb-14">
            <ScrollReveal className="max-w-3xl">
              <h2 className="font-editorial text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-white sm:text-6xl lg:text-[78px]">
                <span className="block">{FEST_CONFIG.headliner.line1}</span>
                <span className="block text-[#F7F5EE]/92">{FEST_CONFIG.headliner.line2}</span>
              </h2>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="font-editorial text-[11px] font-bold uppercase tracking-[0.2em] text-[#CBD5E1] sm:text-xs">
                  {FEST_CONFIG.headliner.meta}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {FEST_CONFIG.headliner.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-editorial border border-white/25 bg-[#040A1E]/55 px-2.5 py-1 text-[10px] font-semibold tracking-[0.06em] text-[#F8FAFC] backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <button
              type="button"
              onClick={() => setBannerPlaying((v) => !v)}
              aria-label={bannerPlaying ? 'Pause ambient stage lighting' : 'Resume ambient stage lighting'}
              aria-pressed={!bannerPlaying}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-white/30 bg-[#040A1E]/55 text-white backdrop-blur-sm transition-colors hover:border-[#B6FF33] hover:text-[#B6FF33]"
            >
              {bannerPlaying ? (
                <Pause className="h-4 w-4" strokeWidth={2.2} />
              ) : (
                <Play className="h-4 w-4" strokeWidth={2.2} />
              )}
            </button>
          </div>
        </section>

        {/* ================================================================
            PRO-SHOW NIGHTS SECTION (Dark Starry Navy)
            ================================================================ */}
        <section
          id="pro-shows"
          className="relative overflow-hidden bg-gradient-to-b from-[#040A1E] via-[#06102A] to-[#081330] py-20 text-[#F8FAFC] sm:py-28 scroll-mt-[84px]"
        >
          <Starfield density="full" className="opacity-65" />

          <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
            <ScrollReveal className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-editorial mb-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F59E0B]">
                  {FEST_CONFIG.scheduleCue}
                </p>
                <h2 className="font-editorial text-4xl font-extrabold tracking-[-0.035em] text-[#F8FAFC] sm:text-5xl">
                  Pro-Show nights
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#94A3B8]">
                Three headline evenings across the floating realms of campus — lights, live sound, and closing night magic.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
              {PRO_SHOW_NIGHTS.map((night, idx) => (
                <ScrollReveal key={night.id} delayMs={idx * 110} className="flex flex-col">
                  <div className="relative mx-auto w-full max-w-[380px] pb-2">
                    <div className={night.floatClass}>
                      <div
                        className="relative aspect-[4/3] w-full overflow-hidden"
                        style={{
                          WebkitMaskImage:
                            'radial-gradient(ellipse 88% 88% at 50% 50%, black 60%, transparent 100%)',
                          maskImage:
                            'radial-gradient(ellipse 88% 88% at 50% 50%, black 60%, transparent 100%)',
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={night.islandSrc}
                          alt={night.islandAlt}
                          className="h-full w-full object-contain mix-blend-lighten"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="relative flex flex-1 flex-col overflow-hidden border border-white/14 bg-[#0B1633]/92 p-6 backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1">
                    <div
                      className="absolute inset-x-0 top-0 h-[3px]"
                      style={{ backgroundColor: night.accentHex }}
                      aria-hidden="true"
                    />
                    <span
                      className="font-editorial text-[11px] font-bold uppercase tracking-[0.2em]"
                      style={{ color: night.accentHex }}
                    >
                      {night.dayEyebrow}
                    </span>
                    <h3 className="font-editorial mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#F8FAFC]">
                      {night.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                      {night.subtitle}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {night.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-editorial border border-white/14 bg-[#040A1E]/70 px-2.5 py-1 text-[10px] font-medium tracking-[0.06em] text-[#CBD5E1]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            4. PASSES SHOWCASE SECTION (Deep Midnight Blue #040A1E)
            ================================================================ */}
        <section
          id="passes"
          className="relative overflow-hidden border-t border-white/10 bg-[#040A1E] py-20 text-[#F8FAFC] sm:py-28 scroll-mt-[84px]"
        >
          <Starfield density="full" className="opacity-70" />

          <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-14">
              {/* Left: Floating Pixel-Art Treasure Chest / Pass Crate */}
              <ScrollReveal className="flex w-full flex-col items-center justify-center lg:w-[42%]">
                <PixelPassChest className="max-w-[260px] sm:max-w-[320px] lg:max-w-[340px]" />
              </ScrollReveal>

              {/* Right: Crisp Dark Bordered Glass Card */}
              <ScrollReveal delayMs={100} className="w-full lg:w-[58%]">
                <div className="border border-white/18 bg-[#0B1633]/88 p-6 backdrop-blur-md shadow-[0_28px_72px_-28px_rgba(0,0,0,0.85)] sm:p-9 lg:p-10">
                  <span className="font-pixel-hud inline-block border border-[#B6FF33]/40 bg-[#040A1E]/85 px-2.5 py-1 text-[9px] text-[#B6FF33]">
                    {FEST_CONFIG.name} • {FEST_CONFIG.city.toUpperCase()}
                  </span>

                  <h2 className="font-editorial mt-4 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
                    All-Access Pass
                  </h2>

                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#94A3B8]">
                    One verified campus pass for year-round events, workshops, club nights, and instant offline QR verification at Newton School of Technology, Pune.
                  </p>

                  {/* Pricing Row — honest TBA state (no fabricated rupee price until backend pricing ships) */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-y border-white/12 py-5 sm:mt-7 sm:gap-3.5">
                    <span className="font-editorial text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                      TBA
                    </span>
                    <span className="font-editorial text-xs font-medium uppercase tracking-[0.14em] text-[#94A3B8]">
                      Pricing Announced Soon
                    </span>
                    <span className="font-pixel-hud bg-[#B6FF33] px-2.5 py-1 text-[10px] font-bold text-[#040A1E] sm:ml-auto">
                      UP TO -25% OFF
                    </span>
                  </div>

                  {/* 3-Column Mini Feature Strip */}
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:divide-x sm:divide-white/12">
                    <div className="sm:pr-4">
                      <span className="font-editorial block text-[10px] font-bold uppercase tracking-[0.2em] text-[#38BDF8]">
                        ENTRY
                      </span>
                      <span className="font-editorial mt-1 block text-sm font-semibold text-white">
                        All year events
                      </span>
                    </div>
                    <div className="sm:px-4">
                      <span className="font-editorial block text-[10px] font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
                        PRO SHOWS
                      </span>
                      <span className="font-editorial mt-1 block text-sm font-semibold text-white">
                        Every night
                      </span>
                    </div>
                    <div className="sm:pl-4">
                      <span className="font-editorial block text-[10px] font-bold uppercase tracking-[0.2em] text-[#B6FF33]">
                        ID
                      </span>
                      <span className="font-editorial mt-1 block text-sm font-semibold text-white">
                        Works offline
                      </span>
                    </div>
                  </div>

                  {/* Full-Width Action Button */}
                  <button
                    type="button"
                    onClick={() =>
                      showToast('All-Access Pass pricing and release dates will be announced soon — stay tuned!')
                    }
                    className="nst-btn-primary mt-8 min-h-[48px] w-full py-3.5 text-sm font-extrabold tracking-widest"
                  >
                    COMING SOON
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Clean 2-tone transition: Deep Navy -> Warm Cream */}
        <PixelVoxelDivider from="#040A1E" to="#F7F5EE" />

        {/* ================================================================
            FAQ SECTION (Solid Warm Cream #F7F5EE — High-Contrast Dark Ink)
            ================================================================ */}
        <section
          id="faq"
          className="nst-cream-section relative bg-[#F7F5EE] text-[#0B1221] nst-dots-paper py-20 sm:py-28 scroll-mt-[84px]"
          style={{ backgroundColor: '#F7F5EE', color: '#0B1221' }}
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <ScrollReveal className="lg:col-span-4">
                <h2 className="font-editorial text-4xl font-extrabold tracking-[-0.035em] text-[#0B1221] sm:text-5xl">
                  Questions
                </h2>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#334155]">
                  Everything you need to know about registrations, passes, team squads, and dynamic QR check-ins.
                </p>
              </ScrollReveal>

              <ScrollReveal className="lg:col-span-8" delayMs={100}>
                <div className="border-t border-slate-300/80">
                  {FEST_FAQS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    const panelId = `fest-faq-panel-${idx}`;
                    const num = String(idx + 1).padStart(2, '0');
                    return (
                      <div key={item.q} className="border-b border-slate-300/80">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="group flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left sm:gap-6 sm:py-5"
                        >
                          <div className="flex items-baseline gap-4 sm:gap-7">
                            <span className="font-mono text-xs font-semibold tabular-nums text-[#475569]">
                              {num}
                            </span>
                            <span className="font-editorial text-[15px] font-bold text-[#0B1221] transition-colors group-hover:text-[#0284C7] sm:text-lg">
                              {item.q}
                            </span>
                          </div>
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center text-[#0B1221] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                            aria-hidden="true"
                          >
                            <Plus className="h-5 w-5" strokeWidth={1.75} />
                          </span>
                        </button>

                        <div
                          id={panelId}
                          className="fest-accordion-panel"
                          data-open={isOpen ? 'true' : 'false'}
                        >
                          <div className="fest-accordion-inner">
                            <p className="pb-5 pl-8 pr-2 text-sm leading-[1.75] text-[#1E293B] sm:pb-6 sm:pl-12 sm:pr-10 sm:text-[15px]">
                              {item.a}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Clean 2-tone transition: Warm Cream -> Dark Navy Footer */}
        <PixelVoxelDivider from="#F7F5EE" to="#040A1E" flip />
      </main>

      <FestFooter onNotice={showToast} />

      {/* Event Detail Preview Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040A1E]/84 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fest-event-modal-title"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden border border-[#38BDF8]/40 bg-[#0B1633] text-[#F8FAFC] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#040A1E]">
              {selectedEvent.imageSrc ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={selectedEvent.imageSrc}
                  alt={selectedEvent.imageAlt}
                  className="h-full w-full object-cover"
                />
              ) : (
                <SpecialEventBanner id={selectedEvent.id} />
              )}
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close event preview"
                className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center border border-white/25 bg-[#040A1E]/85 text-[#F8FAFC] hover:border-[#B6FF33] hover:text-[#B6FF33]"
              >
                <X className="h-4 w-4" />
              </button>
              <span
                className={`font-pixel-hud absolute left-4 top-4 px-2.5 py-1 text-[9px] ${
                  selectedEvent.format === 'TEAM'
                    ? 'bg-[#B6FF33] text-[#060D21]'
                    : 'border border-[#38BDF8]/50 bg-[#040A1E]/90 text-[#38BDF8]'
                }`}
              >
                {selectedEvent.format}
              </span>
            </div>

            <div className="p-6 sm:p-7">
              <span
                className="font-editorial text-[10px] font-bold uppercase tracking-[0.22em]"
                style={{ color: selectedEvent.accentHex }}
              >
                {selectedEvent.categoryLabel}
                {selectedEvent.clubName ? ` • ${selectedEvent.clubName}` : ''}
              </span>
              <h3
                id="fest-event-modal-title"
                className="font-editorial mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#F8FAFC]"
              >
                {selectedEvent.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {selectedEvent.description}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-2.5 border-y border-white/12 py-4 text-xs text-[#CBD5E1] sm:grid-cols-2">
                {selectedEvent.dateLabel && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                    <span>{selectedEvent.dateLabel}</span>
                  </div>
                )}
                {selectedEvent.venue && (
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                    <span>{selectedEvent.venue}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Users className="h-3.5 w-3.5 text-[#B6FF33]" />
                  <span>{selectedEvent.format === 'TEAM' ? 'Team Event' : 'Solo Entry'}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="font-editorial text-xs font-extrabold uppercase tracking-[0.14em] text-[#F8FAFC]">
                  {selectedEvent.isLiveBackendEvent
                    ? selectedEvent.registrationStatus || 'PUBLISHED'
                    : selectedEvent.footerLabel}
                </span>

                <Link
                  href={
                    selectedEvent.isLiveBackendEvent
                      ? selectedEvent.slug
                        ? `/event/${selectedEvent.slug}`
                        : `/student/events/${selectedEvent.id}`
                      : '/student/campus/discover'
                  }
                  className="nst-btn-primary px-6 py-3 text-[11px]"
                >
                  {selectedEvent.isLiveBackendEvent ? 'VIEW & REGISTER' : 'EXPLORE LIVE EVENTS'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast Notice */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[60] border border-[#B6FF33]/60 bg-[#081330]/96 px-5 py-3.5 text-xs font-medium text-[#F8FAFC] backdrop-blur-md shadow-[0_14px_36px_-12px_rgba(0,0,0,0.8)]"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-[#B6FF33]" aria-hidden="true" />
            <span>{toast}</span>
          </div>
        </div>
      )}
    </div>
  );
}
