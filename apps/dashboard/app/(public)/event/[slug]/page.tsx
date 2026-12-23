import React from 'react';
import { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import dayjs from 'dayjs';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Clock,
  Lock,
  MapPin,
  Trophy,
  Users,
} from 'lucide-react';
import { API_BASE_URL } from '@/lib/api';
import { EventRegistrationHandoff } from '@/components/public/EventRegistrationHandoff';
import { EventDetailShell } from '@/components/nst/EventDetailChrome';
import {
  FourPointPixelStar,
  PixelCloud,
  PixelVoxelDivider,
} from '@/components/nst/PixelArt';
import { resolveEventImage } from '@/components/nst/data';
import { ScrollReveal } from '@/components/nst/FestMotion';
import type { FormattedAward, PublicResultsResponse } from '@/lib/event-results-api';

interface PageProps {
  params: Promise<{ slug: string }>;
}

function getApiBase(): string {
  if (API_BASE_URL && API_BASE_URL.startsWith('http')) return API_BASE_URL;
  if (process.env.INTERNAL_API_URL && process.env.INTERNAL_API_URL.startsWith('http')) {
    return process.env.INTERNAL_API_URL;
  }
  return '';
}

async function fetchPublicEvent(slug: string) {
  const apiBase = getApiBase();
  if (!apiBase) return null;

  try {
    const res = await fetch(`${apiBase}/v1/events/public/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });

    if (res.status === 404) return null;
    if (res.status === 401) return { status: 'UNAUTHENTICATED_RESTRICTED' as const };
    if (res.status === 403) return { status: 'FORBIDDEN_RESTRICTED' as const };
    if (!res.ok) return null;

    return await res.json();
  } catch (err) {
    console.error('Error fetching public event:', err);
    return null;
  }
}

async function fetchPublicResults(slug: string): Promise<PublicResultsResponse | null> {
  const apiBase = getApiBase();
  if (!apiBase) return null;

  try {
    const res = await fetch(
      `${apiBase}/v1/events/public/${encodeURIComponent(slug)}/results`,
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function formatDuration(startIso?: string | null, endIso?: string | null): string {
  if (!startIso || !endIso) return 'TBA';
  const start = dayjs(startIso);
  const end = dayjs(endIso);
  const totalMins = end.diff(start, 'minute');
  if (!Number.isFinite(totalMins) || totalMins <= 0) return 'TBA';
  const days = Math.floor(totalMins / (60 * 24));
  const remMins = totalMins - days * 60 * 24;
  const hours = Math.floor(remMins / 60);
  const mins = remMins % 60;
  if (days > 0) {
    return hours > 0 ? `${days}d ${hours}h` : `${days} ${days === 1 ? 'Day' : 'Days'}`;
  }
  if (hours > 0 && mins > 0) return `${hours}h ${mins}m`;
  if (hours > 0) return `${hours}h`;
  return `${mins}m`;
}

function getAwardRecipientSummary(award: FormattedAward): {
  name: string;
  subtitle: string;
} {
  const first = award.recipients[0];
  if (!first) return { name: award.title, subtitle: 'Official placement' };
  if (first.recipient_type === 'TEAM' && first.team) {
    const memberCount = first.members?.length || 0;
    return {
      name: first.team.name,
      subtitle: memberCount > 0 ? `Team • ${memberCount} members` : 'Registered team',
    };
  }
  if (first.recipient_type === 'INDIVIDUAL' && first.student) {
    const parts = [first.student.program, first.student.batch ? `'${first.student.batch.slice(-2)}` : null].filter(Boolean);
    return {
      name: first.student.name,
      subtitle: parts.length > 0 ? parts.join(' ') : 'NST Student',
    };
  }
  if (first.recipient_type === 'EXTERNAL' && first.external) {
    return {
      name: first.external.name,
      subtitle: first.external.details || 'External participant',
    };
  }
  return { name: award.title, subtitle: 'Verified award' };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://events.nstsdc.org';
  const event = await fetchPublicEvent(slug);

  if (
    !event ||
    event.redirect ||
    event.status === 'UNAUTHENTICATED_RESTRICTED' ||
    event.status === 'FORBIDDEN_RESTRICTED'
  ) {
    return {
      title: 'Event Not Found — NST Events',
      robots: { index: false, follow: false },
    };
  }

  const isUnlisted = event.visibility === 'UNLISTED';
  const canonicalUrl = `${siteUrl}/event/${event.slug || slug}`;
  const banner = event.banner_url || `${siteUrl}/icon.png`;

  return {
    title: `${event.title} — NST Events`,
    description:
      event.description ||
      `Attend ${event.title} organized by ${event.primary_club?.name || 'NST Student Club'}.`,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: isUnlisted ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: `${event.title} — NST Events`,
      description: event.description || 'Campus event at Newton School of Technology',
      url: canonicalUrl,
      siteName: 'NST Events',
      images: [
        {
          url: banner,
          width: 1200,
          height: 630,
          alt: event.title,
        },
      ],
      type: 'article',
      publishedTime: event.start_time,
    },
    twitter: {
      card: 'summary_large_image',
      title: event.title,
      description: event.description || 'Campus event at Newton School of Technology',
      images: [banner],
    },
  };
}

export default async function PublicEventPage({ params }: PageProps) {
  const { slug } = await params;
  const event = await fetchPublicEvent(slug);

  if (!event) {
    notFound();
  }

  // Handle permanent direct redirect (HTTP 308)
  if (event.redirect && event.canonical_slug) {
    permanentRedirect(`/event/${event.canonical_slug}`);
  }

  // Handle restricted event gating
  if (
    event.status === 'UNAUTHENTICATED_RESTRICTED' ||
    event.status === 'FORBIDDEN_RESTRICTED'
  ) {
    return (
      <EventDetailShell>
        <div className="bg-[#040A1E] text-[#F8FAFC] py-24 px-6 flex items-center justify-center min-h-[70vh]">
          <div className="max-w-md w-full border border-[#F59E0B]/40 bg-[#0B1633]/92 p-8 text-center backdrop-blur-md shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-[#F59E0B]/50 bg-[#040A1E] text-[#F59E0B]">
              <Lock className="h-8 w-8" />
            </div>
            <span className="font-pixel-hud inline-block border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-3 py-1 text-[10px] text-[#F59E0B]">
              RESTRICTED EVENT
            </span>
            <h1 className="font-editorial mt-5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Institutional Access Required
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              This event is restricted to verified Newton School of Technology / ADYPU students and faculty. Sign in with your institutional Google account (@adypu.edu.in or @newtonschool.co) to view details and register.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href={`/login?redirect=/event/${encodeURIComponent(slug)}`}
                className="nst-btn-primary px-6 py-3 text-xs font-extrabold tracking-widest"
              >
                SIGN IN WITH GOOGLE
              </Link>
              <Link
                href="/student/campus/discover"
                className="nst-btn-outline-nav px-6 py-3 text-xs"
              >
                ALL EVENTS
              </Link>
            </div>
          </div>
        </div>
      </EventDetailShell>
    );
  }

  const resultsData = await fetchPublicResults(event.slug || slug);
  const podium =
    resultsData?.status === 'PUBLISHED' && resultsData.results?.podium?.length
      ? [...resultsData.results.podium].sort(
          (a, b) => (a.placement ?? 99) - (b.placement ?? 99),
        )
      : [];

  const startDate = dayjs(event.start_time);
  const endDate = dayjs(event.end_time);
  const formattedDate = startDate.format('ddd, D MMM YYYY');
  const formattedTimeRange = `${startDate.format('h:mm A')} – ${endDate.format('h:mm A')}`;
  const durationLabel = formatDuration(event.start_time, event.end_time);
  const deadlineLabel = event.registration_end_time
    ? dayjs(event.registration_end_time).format('D MMM YYYY, h:mm A')
    : 'Announced on portal';
  const registrationWindowLabel =
    event.registration_start_time && event.registration_end_time
      ? `${dayjs(event.registration_start_time).format('D MMM')} – ${dayjs(event.registration_end_time).format('D MMM YYYY, h:mm A')}`
      : event.registration_end_time
        ? `Closes ${deadlineLabel}`
        : 'Managed on student portal';

  const visual = resolveEventImage(event.event_type);
  const artworkSrc = event.banner_url || visual.src;
  const artworkAlt = event.banner_url ? event.title : visual.alt;
  const regMode = event.registration_mode || event.registrationMode;
  const regStatus: 'UPCOMING' | 'NOT_STARTED' | 'OPEN' | 'CLOSING_SOON' | 'CLOSED' =
    event.registration_status || 'CLOSED';
  const isClosed =
    regStatus === 'CLOSED' || event.state === 'CANCELLED' || event.state === 'ARCHIVED';
  const isNotStarted = regStatus === 'NOT_STARTED' || regStatus === 'UPCOMING';
  const isTeam = (event.registration_type || '').toUpperCase() === 'TEAM';

  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://events.nstsdc.org';
  const canonicalUrl = `${siteUrl}/event/${event.slug || slug}`;
  const banner = event.banner_url || `${siteUrl}/icon.png`;

  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description:
      event.description ||
      `Attend ${event.title} organized by ${event.primary_club?.name || 'NST Student Club'}.`,
    startDate: event.start_time,
    endDate: event.end_time || event.start_time,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: event.location_name || 'Newton School of Technology, ADYPU Campus',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
    },
    image: [banner],
    organizer: {
      '@type': 'Organization',
      name: event.primary_club?.name || 'Newton School of Technology (NST SDC)',
      url: siteUrl,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: canonicalUrl,
    },
  };

  const clubsList =
    Array.isArray(event.clubs) && event.clubs.length > 0
      ? event.clubs.map((c: { name: string }) => c.name).join(', ')
      : event.primary_club?.name || 'Newton School of Technology, Pune';

  const specRows = [
    { label: 'FORMAT', value: isTeam ? 'Team Entry' : 'Solo Entry' },
    { label: 'CATEGORY', value: (event.event_type || 'OTHER').replace(/_/g, ' ') },
    { label: 'ORGANIZER', value: clubsList },
    {
      label: 'ACCESS',
      value:
        event.visibility === 'RESTRICTED'
          ? 'Verified Institutional Accounts (@adypu.edu.in / @newtonschool.co)'
          : 'Public Event View (Institutional login to register)',
    },
    { label: 'REGISTRATION', value: registrationWindowLabel },
    { label: 'VENUE', value: event.location_name || 'ADYPU Campus, Pune' },
  ];

  return (
    <EventDetailShell hasMobileBar>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />

      {/* ================================================================
          DARK HERO BANNER (#133D8C -> #0B2252) WITH CLOUDS & ARTWORK
          ================================================================ */}
      <section
        className="relative overflow-hidden text-[#F8FAFC]"
        style={{
          background: 'linear-gradient(180deg, #133D8C 0%, #0E2F6F 52%, #0B2252 100%)',
        }}
      >
        {/* Subtle drifting pixel clouds & sparkles on the right behind artwork (hidden on narrow mobile) */}
        <div className="pointer-events-none absolute inset-0 hidden overflow-hidden sm:block" aria-hidden="true">
          <div className="absolute right-[4%] top-8 w-36 opacity-25">
            <div className="animate-nst-drift" style={{ '--dur': '34s' } as React.CSSProperties}>
              <PixelCloud className="h-auto w-full" fill="#DCEFFC" shade="#8CC2EE" highlight="#FFFFFF" />
            </div>
          </div>
          <div className="absolute right-[26%] bottom-10 w-28 opacity-18">
            <div
              className="animate-nst-drift"
              style={{ '--dur': '42s', '--delay': '-11s' } as React.CSSProperties}
            >
              <PixelCloud className="h-auto w-full" fill="#9ED1FA" shade="#4A85C6" highlight="#E0F2FE" />
            </div>
          </div>
          <span className="hero-sky-twinkle absolute right-[12%] top-[16%] h-3 w-3">
            <FourPointPixelStar className="h-full w-full" fill="#FFFFFF" />
          </span>
          <span
            className="hero-sky-twinkle absolute right-[38%] top-[24%] h-2.5 w-2.5"
            style={{ '--twinkle-delay': '-1.4s' } as React.CSSProperties}
          >
            <FourPointPixelStar className="h-full w-full" fill="#FEF08A" />
          </span>
          <span
            className="hero-sky-twinkle absolute right-[6%] bottom-[22%] h-3 w-3"
            style={{ '--twinkle-delay': '-2.2s' } as React.CSSProperties}
          >
            <FourPointPixelStar className="h-full w-full" fill="#B6FF33" />
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 pt-10 pb-14 sm:px-8 lg:px-10 lg:pt-12 lg:pb-16">
          {/* Back Link */}
          <Link
            href="/student/campus/discover"
            className="font-editorial group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/85 transition-colors hover:text-[#B6FF33]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>ALL EVENTS</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Stack */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="font-editorial text-[11px] font-bold uppercase tracking-[0.22em]"
                  style={{ color: visual.accent }}
                >
                  {(event.event_type || 'EVENT').toUpperCase()}
                </span>
                <span className="h-1 w-1 rounded-full bg-white/40" aria-hidden="true" />
                <span
                  className={`font-pixel-hud inline-flex items-center gap-1.5 border bg-[#040A1E]/85 px-2.5 py-0.5 text-[9px] ${
                    isTeam
                      ? 'border-[#B6FF33]/50 text-[#B6FF33]'
                      : 'border-[#38BDF8]/50 text-[#38BDF8]'
                  }`}
                >
                  {isTeam ? 'TEAM' : 'SOLO'}
                </span>
                {event.primary_club && (
                  <span className="inline-flex items-center gap-1.5 border border-white/20 bg-white/8 px-2.5 py-0.5 font-editorial text-[11px] font-semibold text-white/90">
                    <Building2 className="h-3.5 w-3.5 text-[#38BDF8]" />
                    {event.primary_club.name}
                  </span>
                )}
              </div>

              <h1 className="font-editorial mt-4 text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px]">
                {event.title}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                {formattedDate} • {formattedTimeRange} • {event.location_name || 'ADYPU Campus, Pune'}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/event/${event.slug || slug}/results`}
                  className="font-editorial inline-flex items-center gap-2 border border-white/30 bg-[#040A1E]/55 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:border-[#B6FF33] hover:text-[#B6FF33]"
                >
                  <Trophy className="h-3.5 w-3.5 text-[#B6FF33]" />
                  <span>Official Results</span>
                </Link>
              </div>
            </div>

            {/* Right Framed Artwork */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-white/25 bg-[#040A1E] shadow-[0_24px_56px_-22px_rgba(4,10,30,0.75)]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={artworkSrc}
                    alt={artworkAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PixelVoxelDivider from="#0B2252" to="#F7F5EE" />

      {/* ================================================================
          MAIN 2-COLUMN EDITORIAL BODY (WARM CREAM #F7F5EE)
          ================================================================ */}
      <section
        className="nst-cream-section relative bg-[#F7F5EE] text-[#0B1221] nst-dots-paper py-12 sm:py-20"
        style={{ backgroundColor: '#F7F5EE', color: '#0B1221' }}
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          {event.state === 'CANCELLED' && (
            <div className="mb-8 flex items-start gap-3 border border-rose-500/40 bg-rose-50 p-4 text-rose-900">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              <div>
                <h2 className="font-editorial text-xs font-extrabold uppercase tracking-[0.16em] text-rose-700">
                  Event Cancelled
                </h2>
                <p className="mt-1 text-sm text-rose-800/90">
                  {event.cancellation_reason || 'This event has been cancelled by the organizers.'}
                </p>
              </div>
            </div>
          )}

          {event.state === 'ARCHIVED' && (
            <div className="mb-8 flex items-start gap-3 border border-[#111827]/20 bg-[#EFECE3] p-4 text-[#111827]">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#4B5563]" />
              <div>
                <h2 className="font-editorial text-xs font-extrabold uppercase tracking-[0.16em] text-[#040A1E]">
                  Archived Event
                </h2>
                <p className="mt-1 text-sm text-[#4B5563]">
                  This event has concluded and its record is preserved for campus reference.
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
            {/* Left Scrollable Details Column */}
            <div className="flex flex-col gap-12 min-w-0">
              {/* Overview */}
              <ScrollReveal>
                <h2 className="font-editorial text-2xl font-extrabold tracking-[-0.025em] text-[#040A1E] sm:text-3xl">
                  Overview
                </h2>
                <div className="mt-4 h-px bg-[#111827]/14" />
                <div className="mt-6 whitespace-pre-wrap text-[15px] leading-[1.78] text-[#374151] sm:text-base">
                  {event.description || 'No detailed overview has been published for this event yet.'}
                </div>
              </ScrollReveal>

              {/* Results / Leaderboard (rendered strictly when official results are PUBLISHED) */}
              {podium.length > 0 && (
                <ScrollReveal>
                  <div className="flex items-end justify-between gap-4">
                    <h2 className="font-editorial text-2xl font-extrabold tracking-[-0.025em] text-[#040A1E] sm:text-3xl">
                      Results &amp; Standings
                    </h2>
                    <Link
                      href={`/event/${event.slug || slug}/results`}
                      className="font-editorial group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#040A1E] hover:text-[#0284C7]"
                    >
                      FULL LEDGER
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <div className="mt-4 divide-y divide-[#111827]/14 border border-[#111827]/14 bg-white">
                    {podium.map((award, idx) => {
                      const rank = award.placement ?? idx + 1;
                      const summary = getAwardRecipientSummary(award);
                      const badgeStyle =
                        rank === 1
                          ? 'bg-[#F59E0B] text-[#040A1E]'
                          : rank === 2
                            ? 'bg-[#CBD5E1] text-[#040A1E]'
                            : 'bg-[#B45309] text-white';
                      const rankLabel =
                        rank === 1 ? '1ST' : rank === 2 ? '2ND' : rank === 3 ? '3RD' : `${rank}TH`;

                      return (
                        <div
                          key={`${award.title}-${idx}`}
                          className="flex items-center justify-between gap-4 px-5 py-4"
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            <span
                              className={`font-pixel-hud inline-flex w-12 shrink-0 items-center justify-center py-1.5 text-[10px] font-bold ${badgeStyle}`}
                            >
                              {rankLabel}
                            </span>
                            <div className="min-w-0">
                              <p className="font-editorial truncate text-sm font-bold text-[#040A1E] sm:text-base">
                                {summary.name}
                              </p>
                              <p className="truncate text-xs text-[#4B5563]">
                                {award.title} • {summary.subtitle}
                              </p>
                            </div>
                          </div>
                          <span className="font-editorial shrink-0 bg-[#B6FF33] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#040A1E]">
                            {rankLabel} PLACE
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </ScrollReveal>
              )}

              {/* Structured Specification Table (real API fields only) */}
              <ScrollReveal>
                <h2 className="font-editorial text-2xl font-extrabold tracking-[-0.025em] text-[#040A1E] sm:text-3xl">
                  Event Specifications
                </h2>
                <div className="mt-4 divide-y divide-[#111827]/14 border-y border-[#111827]/14">
                  {specRows.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-[190px_minmax(0,1fr)] sm:items-baseline sm:gap-6"
                    >
                      <span className="font-editorial text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#040A1E]">
                        {row.label}
                      </span>
                      <span className="text-sm leading-relaxed text-[#374151] sm:text-right sm:text-[15px]">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Preserved Registration Handoff (Mobile deep link + Desktop QR + Web Link) */}
              <ScrollReveal>
                <EventRegistrationHandoff
                  eventId={event.id}
                  eventSlug={event.slug}
                  eventTitle={event.title}
                  registrationStatus={regStatus}
                  registrationMode={regMode}
                  registrationType={event.registration_type}
                />
              </ScrollReveal>
            </div>

            {/* Right Sticky Summary Card (top-24) */}
            <aside className="lg:sticky lg:top-24">
              <div className="border border-[#111827]/16 bg-white p-6 shadow-[0_20px_48px_-26px_rgba(4,10,30,0.28)] sm:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <span className="font-editorial block text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B7280]">
                      ENTRY FEE
                    </span>
                    <span className="font-editorial mt-1 block text-3xl font-extrabold tracking-[-0.03em] text-[#040A1E]">
                      Free
                    </span>
                  </div>
                  <span
                    className={`font-pixel-hud px-2.5 py-1 text-[9px] ${
                      isClosed
                        ? 'border border-[#111827]/20 bg-[#EFECE3] text-[#4B5563]'
                        : 'bg-[#040A1E] text-[#B6FF33]'
                    }`}
                  >
                    {isClosed
                      ? 'CLOSED'
                      : isNotStarted
                        ? 'UPCOMING'
                        : regMode === 'NOT_REQUIRED'
                          ? 'OPEN'
                          : 'LIVE'}
                  </span>
                </div>

                <p className="mt-3 text-xs text-[#4B5563]">
                  Deadline: <span className="font-semibold text-[#111827]">{deadlineLabel}</span>
                </p>

                {/* Primary Status / Action Button */}
                <div className="mt-6">
                  {regMode === 'NOT_REQUIRED' ? (
                    <div className="w-full border-2 border-emerald-600/50 bg-emerald-50 py-3.5 text-center font-editorial text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-800">
                      OPEN ENTRY — WALK-INS
                    </div>
                  ) : isClosed ? (
                    <button
                      type="button"
                      disabled
                      className="w-full cursor-not-allowed border border-[#111827]/22 bg-[#EFECE3] py-3.5 font-editorial text-xs font-extrabold uppercase tracking-[0.14em] text-[#6B7280]"
                    >
                      REGISTRATION CLOSED
                    </button>
                  ) : isNotStarted ? (
                    <div className="w-full border border-[#111827]/22 bg-[#EFECE3] py-3.5 text-center font-editorial text-xs font-extrabold uppercase tracking-[0.14em] text-[#040A1E]">
                      REGISTRATION OPENS SOON
                    </div>
                  ) : (
                    <Link
                      href={`/student/events/${event.id}`}
                      className="nst-btn-primary w-full py-3.5 text-sm font-extrabold tracking-widest"
                    >
                      REGISTER NOW
                    </Link>
                  )}
                </div>

                {/* Key-Value Summary List */}
                <dl className="mt-6 divide-y divide-[#111827]/12 border-t border-[#111827]/12 text-xs">
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="font-editorial font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                      ENTRY
                    </dt>
                    <dd className="font-semibold text-[#040A1E]">Free (Institutional)</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="font-editorial font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                      FORMAT
                    </dt>
                    <dd className="inline-flex items-center gap-1.5 font-semibold text-[#040A1E]">
                      <Users className="h-3.5 w-3.5 text-[#0284C7]" />
                      {isTeam ? 'Team' : 'Solo'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="font-editorial font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                      DURATION
                    </dt>
                    <dd className="font-semibold text-[#040A1E]">{durationLabel}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <dt className="font-editorial shrink-0 font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                      DATE &amp; TIME
                    </dt>
                    <dd className="inline-flex flex-col items-end text-right font-semibold text-[#040A1E]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#0284C7]" />
                        {formattedDate}
                      </span>
                      <span className="mt-0.5 text-[11px] font-medium text-[#4B5563]">
                        {formattedTimeRange}
                      </span>
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-3.5">
                    <dt className="font-editorial shrink-0 font-bold uppercase tracking-[0.14em] text-[#6B7280]">
                      VENUE
                    </dt>
                    <dd className="inline-flex items-start gap-1.5 text-right font-semibold text-[#040A1E]">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97706]" />
                      <span>{event.location_name || 'ADYPU Campus, Pune'}</span>
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <PixelVoxelDivider from="#F7F5EE" to="#040A1E" flip />

      {/* Compact Fixed Bottom Action Bar on Mobile & Tablet (< 1024px) */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#040A1E]/96 px-4 pt-3 backdrop-blur-md shadow-[0_-12px_32px_-12px_rgba(0,0,0,0.75)] lg:hidden"
        style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom, 0px))' }}
      >
        <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="font-editorial block text-[10px] font-bold uppercase tracking-[0.18em] text-[#94A3B8]">
              ENTRY • {isTeam ? 'TEAM' : 'SOLO'}
            </span>
            <span className="font-editorial block truncate text-sm font-extrabold text-white">
              Free{' '}
              <span className="font-medium text-[#CBD5E1]">
                • {isClosed ? 'Closed' : isNotStarted ? 'Soon' : 'Open'}
              </span>
            </span>
          </div>

          {regMode === 'NOT_REQUIRED' ? (
            <span className="inline-flex min-h-[44px] shrink-0 items-center justify-center border border-emerald-400/60 bg-emerald-500/15 px-4 font-editorial text-xs font-extrabold uppercase tracking-[0.12em] text-emerald-300">
              OPEN ENTRY
            </span>
          ) : isClosed ? (
            <button
              type="button"
              disabled
              className="inline-flex min-h-[44px] shrink-0 cursor-not-allowed items-center justify-center border border-white/20 bg-white/8 px-4 font-editorial text-xs font-extrabold uppercase tracking-[0.12em] text-[#94A3B8]"
            >
              CLOSED
            </button>
          ) : isNotStarted ? (
            <span className="inline-flex min-h-[44px] shrink-0 items-center justify-center border border-white/25 bg-white/8 px-4 font-editorial text-xs font-extrabold uppercase tracking-[0.12em] text-white">
              OPENS SOON
            </span>
          ) : (
            <Link
              href={`/student/events/${event.id}`}
              className="nst-btn-primary inline-flex min-h-[44px] shrink-0 items-center justify-center px-5 text-xs font-extrabold tracking-widest"
            >
              REGISTER NOW
            </Link>
          )}
        </div>
      </div>
    </EventDetailShell>
  );
}
