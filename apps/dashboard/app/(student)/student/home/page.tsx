'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import relativeTime from 'dayjs/plugin/relativeTime';
import {
  ArrowRight,
  Calendar,
  Compass,
  MapPin,
  QrCode,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { useCurrentUser } from '../../../../hooks/useCurrentUser';
import { useMyRegistrations } from '../../../../hooks/useMyRegistrations';
import { useDashboardSummary } from '../../../../hooks/useDashboardSummary';
import { useEvents } from '../../../../hooks/useEvents';
import { Skeleton } from '../../../../components/ui/Skeleton';
import { ErrorState } from '../../../../components/ui/ErrorState';
import { PixelVoxelDivider } from '../../../../components/nst/PixelArt';
import { Starfield } from '../../../../components/nst/FestMotion';
import { CAMPUS_CLUBS, resolveEventImage } from '../../../../components/nst/data';

dayjs.extend(isBetween);
dayjs.extend(relativeTime);

export default function StudentHomePage() {
  const router = useRouter();
  const { data: user, isLoading: isUserLoading, isError: isUserError, refetch: refetchUser } = useCurrentUser();
  const { data: registrations, isLoading: isRegLoading, isError: isRegError, refetch: refetchReg } = useMyRegistrations();
  const { data: summary, isLoading: isSummaryLoading, isError: isSummaryError, refetch: refetchSummary } = useDashboardSummary();
  const { data: eventsResponse, isLoading: isEventsLoading, isError: isEventsError, refetch: refetchEvents } = useEvents({ limit: 8 });

  if (isUserLoading || isRegLoading || isSummaryLoading) {
    return (
      <div className="nst-pixel-theme min-h-screen w-full bg-[#060D21] p-6 sm:p-10">
        <div className="mx-auto max-w-[1280px] space-y-6">
          <Skeleton className="h-24 w-72 rounded-none bg-[#0E1B3D]" />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Skeleton className="h-28 rounded-none bg-[#0E1B3D]" />
            <Skeleton className="h-28 rounded-none bg-[#0E1B3D]" />
            <Skeleton className="h-28 rounded-none bg-[#0E1B3D]" />
            <Skeleton className="h-28 rounded-none bg-[#0E1B3D]" />
          </div>
          <Skeleton className="h-80 w-full rounded-none bg-[#0E1B3D]" />
        </div>
      </div>
    );
  }

  if (isUserError || isRegError || isSummaryError) {
    return (
      <div className="nst-pixel-theme flex min-h-screen w-full items-center justify-center bg-[#060D21] p-8">
        <div className="w-full max-w-lg border border-[#38BDF8]/35 bg-[#0E1B3D] p-8">
          <ErrorState
            title="Could not load your home page"
            message="We could not retrieve your latest schedule and statistics."
            action={
              <button
                className="nst-btn-primary px-6 py-3 text-xs"
                onClick={() => {
                  refetchUser();
                  refetchReg();
                  refetchSummary();
                }}
              >
                Retry
              </button>
            }
          />
        </div>
      </div>
    );
  }

  const hour = dayjs().hour();
  const greetingTime = hour < 12 ? 'GOOD MORNING' : hour < 17 ? 'GOOD AFTERNOON' : 'GOOD EVENING';
  const rawFirstName = user?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'BUILDER';
  const firstNameUpper = rawFirstName.toUpperCase();

  const now = dayjs();
  const liveRegistrations = (registrations || []).filter((reg) => {
    if (reg.registrationStatus !== 'REGISTERED') return false;
    if (!reg.event?.startTime || !reg.event?.endTime) return false;
    try {
      const startTime = dayjs(reg.event.startTime);
      const endTime = dayjs(reg.event.endTime);
      return now.isBetween(startTime.subtract(15, 'minute'), endTime, null, '[]');
    } catch {
      return false;
    }
  });

  const activeEventReg = liveRegistrations[0] || null;
  const upcomingRegistrations = (registrations || [])
    .filter((reg) => {
      if (reg.registrationStatus !== 'REGISTERED' && reg.registrationStatus !== 'WAITLISTED') return false;
      if (activeEventReg && reg.id === activeEventReg.id) return false;
      if (!reg.event?.endTime) return false;
      return dayjs(reg.event.endTime).isAfter(now);
    })
    .sort((a, b) => dayjs(a.event?.startTime).valueOf() - dayjs(b.event?.startTime).valueOf());

  const nextEventReg = upcomingRegistrations[0] || null;
  const backendEvents = eventsResponse?.data || [];

  const stats = [
    { label: 'Verified XP', value: summary?.totalPoints ?? 0, accent: '#B6FF33', icon: Sparkles },
    { label: 'Events Attended', value: summary?.eventsAttendedCount ?? 0, accent: '#38BDF8', icon: Calendar },
    { label: 'My Clubs', value: summary?.my_clubs?.length ?? 0, accent: '#F59E0B', icon: Users },
    { label: 'Active Passes', value: (registrations || []).length, accent: '#F8FAFC', icon: QrCode },
  ];

  return (
    <div className="nst-pixel-theme min-h-screen w-full overflow-x-clip">
      {/* ================================================================
          STARRY NAVY STUDENT HUB HEADER
          ================================================================ */}
      <section className="nst-hero-sky relative overflow-hidden pt-12 pb-16">
        <Starfield density="top" className="opacity-65" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="font-editorial mb-4 inline-flex items-center gap-2 border border-[#38BDF8]/35 bg-[#060D21]/70 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E2E8F0]">
                <span className="h-1.5 w-1.5 bg-[#B6FF33] animate-nst-pulse" />
                {greetingTime} • STUDENT HUB
              </div>
              <h1 className="font-editorial text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] text-[#F8FAFC] sm:text-6xl lg:text-7xl">
                {firstNameUpper}
              </h1>
              <p className="mt-3 max-w-xl text-sm text-[#94A3B8] sm:text-base">
                {user?.academic_profile?.batch?.program?.name || 'Newton School of Technology, Pune'} — your schedule, event passes, and live check-ins.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/student/campus/discover" className="nst-btn-primary px-6 py-3 text-[11px]">
                <Compass className="h-4 w-4" /> EXPLORE EVENTS
              </Link>
              <Link href="/student/events" className="nst-btn-secondary px-6 py-3 text-[11px]">
                <QrCode className="h-4 w-4" /> MY PASSES
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map(({ label, value, accent, icon: Icon }) => (
              <div
                key={label}
                className="border border-white/14 bg-[#0E1B3D]/85 p-5 backdrop-blur-sm"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-editorial text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94A3B8]">
                    {label}
                  </span>
                  <Icon className="h-4 w-4" style={{ color: accent }} />
                </div>
                <div
                  className="font-editorial text-4xl font-extrabold leading-none tabular-nums"
                  style={{ color: accent }}
                >
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PixelVoxelDivider from="#0B1736" to="#F4F1EA" mid="#233357" accent="#64748B" />

      {/* ================================================================
          WARM CREAM: ACTIVE / NEXT PASS & QUICK LINKS
          ================================================================ */}
      <section className="bg-[#F4F1EA] text-[#111827] nst-dots-paper py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Active / Next Event Pass Card */}
            <div className="relative overflow-hidden border border-[#111827]/16 bg-[#0B1736] p-7 text-[#F8FAFC] lg:col-span-7 flex flex-col justify-between">
              <div
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ backgroundColor: activeEventReg ? '#B6FF33' : '#38BDF8' }}
                aria-hidden="true"
              />
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="font-editorial inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#B6FF33]">
                    <span className="h-2 w-2 bg-[#B6FF33] animate-nst-pulse" />
                    {activeEventReg ? 'LIVE CHECK-IN OPEN' : nextEventReg ? 'UPCOMING PASS' : 'NOTHING SCHEDULED'}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#38BDF8]">
                    {activeEventReg || nextEventReg ? 'TOTP READY' : 'EMPTY'}
                  </span>
                </div>

                {activeEventReg || nextEventReg ? (
                  <>
                    <h2 className="font-editorial text-3xl font-extrabold tracking-[-0.03em] text-[#F8FAFC] sm:text-4xl">
                      {(activeEventReg || nextEventReg)?.event?.title || 'Campus Event'}
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#CBD5E1]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                        {(activeEventReg || nextEventReg)?.event?.locationName || 'Main Campus'}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                        {dayjs((activeEventReg || nextEventReg)?.event?.startTime).format('DD MMM • hh:mm A')}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="font-editorial text-3xl font-extrabold tracking-[-0.03em] text-[#F8FAFC] sm:text-4xl">
                      No active passes yet.
                    </h2>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-[#94A3B8]">
                      Register for an upcoming workshop, hackathon, or cultural night to unlock your pass and QR check-in.
                    </p>
                  </>
                )}
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() =>
                    router.push(
                      activeEventReg || nextEventReg
                        ? `/student/events/${(activeEventReg || nextEventReg)?.eventId}`
                        : '/student/campus/discover'
                    )
                  }
                  className="nst-btn-primary px-6 py-3 text-[11px]"
                >
                  {activeEventReg ? 'OPEN CHECK-IN PASS' : nextEventReg ? 'VIEW EVENT PASS' : 'EXPLORE EVENTS'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Navigation Grid */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {[
                { label: 'Clubs', sub: `${CAMPUS_CLUBS.length} communities`, href: '/student/campus/clubs', icon: Users, color: '#0284C7' },
                { label: 'Projects', sub: 'Student builds', href: '/projects', icon: Compass, color: '#0B1736' },
                { label: 'Directory', sub: 'Talent & ranks', href: '/students', icon: Trophy, color: '#D97706' },
                { label: 'Fest Site', sub: 'Overview', href: '/', icon: Sparkles, color: '#0B1736' },
              ].map(({ label, sub, href, icon: Icon, color }) => (
                <Link
                  key={label}
                  href={href}
                  className="group flex flex-col justify-between border border-[#111827]/14 bg-[#ECE7DC] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#0B1736] hover:bg-white"
                >
                  <Icon className="h-5 w-5" style={{ color }} />
                  <div className="mt-6">
                    <div className="font-editorial text-xl font-extrabold text-[#111827] group-hover:text-[#0284C7]">
                      {label}
                    </div>
                    <div className="font-editorial mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4B5563]">
                      {sub}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PixelVoxelDivider from="#F4F1EA" to="#060D21" mid="#64748B" accent="#1E3056" flip />

      {/* ================================================================
          DARK STARRY NAVY: UPCOMING EVENTS GRID
          ================================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#060D21] to-[#0B1736] py-16 text-[#F8FAFC] sm:py-24">
        <Starfield density="full" className="opacity-45" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-editorial mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#38BDF8]">
                Live Campus Feed
              </p>
              <h2 className="font-editorial text-4xl font-extrabold tracking-[-0.03em] text-[#F8FAFC] sm:text-5xl">
                Upcoming Events
              </h2>
            </div>
            <button
              type="button"
              onClick={() => router.push('/student/campus/discover')}
              className="font-editorial inline-flex cursor-pointer items-center gap-2 border-0 bg-transparent text-xs font-bold uppercase tracking-[0.18em] text-[#B6FF33] hover:text-[#F8FAFC]"
            >
              ALL EVENTS <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {isEventsLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-72 rounded-none bg-[#0E1B3D]" />
              ))}
            </div>
          ) : isEventsError ? (
            <div className="border border-[#FB7185]/40 bg-[#0E1B3D] p-8 text-center">
              <p className="mb-4 text-sm text-[#94A3B8]">
                We could not retrieve the latest campus event schedule.
              </p>
              <button
                type="button"
                onClick={() => refetchEvents()}
                className="nst-btn-primary px-6 py-3 text-xs"
              >
                Retry Connection
              </button>
            </div>
          ) : backendEvents.length === 0 ? (
            <div className="border border-white/14 bg-[#0E1B3D] p-12 text-center">
              <h3 className="font-editorial text-2xl font-extrabold text-[#F8FAFC]">
                No upcoming events scheduled yet.
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#94A3B8]">
                There are currently no published upcoming sessions on the campus schedule. Check back soon or explore campus clubs.
              </p>
              <Link
                href="/student/campus/discover"
                className="nst-btn-primary mt-6 px-6 py-3 text-xs"
              >
                EXPLORE CAMPUS <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {backendEvents.slice(0, 8).map((ev) => {
                const visual = resolveEventImage(ev.eventType);
                const bannerUrl = (ev.metadata as Record<string, unknown> | null | undefined)?.banner_url as string | undefined;
                const isTeam = (ev.registrationType || '').toUpperCase() === 'TEAM';
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => router.push(`/student/events/${ev.id}`)}
                    className="fest-event-card group flex h-full w-full cursor-pointer flex-col overflow-hidden text-left"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060D21]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={bannerUrl || visual.src}
                        alt={ev.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <span
                        className={`font-pixel-hud absolute right-3 top-3 px-2 py-1 text-[9px] ${
                          isTeam
                            ? 'bg-[#B6FF33] text-[#060D21]'
                            : 'bg-[#060D21]/90 text-[#38BDF8] border border-[#38BDF8]/50'
                        }`}
                      >
                        {isTeam ? 'TEAM' : 'SOLO'}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <span
                        className="font-editorial text-[10px] font-bold uppercase tracking-[0.2em]"
                        style={{ color: visual.accent }}
                      >
                        {(ev.eventType || 'EVENT').toUpperCase()}
                      </span>
                      <h3 className="font-editorial mt-2 text-lg font-bold leading-snug text-[#F8FAFC] transition-colors group-hover:text-[#B6FF33]">
                        {ev.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#94A3B8]">
                        {ev.description || 'Verified campus event at Newton School of Technology, Pune.'}
                      </p>
                      <div className="mt-auto pt-5">
                        <div className="flex items-center justify-between gap-2 border-t border-white/12 pt-3.5 text-[11px] font-semibold text-[#CBD5E1]">
                          <div className="min-w-0 truncate">
                            {ev.locationName && (
                              <span className="inline-flex items-center gap-1 text-[#94A3B8]">
                                <MapPin className="h-3 w-3 shrink-0 text-[#F59E0B]" />
                                <span className="truncate">{ev.locationName}</span>
                              </span>
                            )}
                            {ev.startTime && (
                              <span className="block font-mono text-[10px] font-medium text-[#CBD5E1] mt-0.5">
                                {dayjs(ev.startTime).format('DD MMM • HH:mm')}
                              </span>
                            )}
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#38BDF8] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#B6FF33]" />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
