'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, Calendar, User, Users, Sun, Moon, ChevronDown } from 'lucide-react';
import { useTheme } from 'next-themes';
import clsx from 'clsx';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { BackButton } from '../ui/BackButton';
import { StudentNotificationPopover } from '../notifications/StudentNotificationPopover';
import { useClubAdmin } from './ClubAdminProvider';
import { ClubAdminToggle } from './ClubAdminToggle';
import { NstPixelLogo } from '../nst/PixelArt';
import { isPlatformAdmin, isFacultyAdmin } from '../../lib/auth-helpers';
import { StudentFooter } from '../brand/StudentFooter';
import { useRealtimeNotifications } from '../../hooks/useRealtimeNotifications';

const studentNavItems = [
  { label: 'Home', href: '/student/home', icon: Home },
  { label: 'Events', href: '/student/campus/discover', icon: Calendar, exactMatch: false },
  { label: 'Campus', href: '/student/campus', icon: Compass, exactMatch: false },
  { label: 'My Events', href: '/student/events', icon: Calendar },
  { label: 'Projects', href: '/projects', icon: Compass, exactMatch: false },
  { label: 'Students', href: '/students', icon: Users, exactMatch: false },
  { label: 'Profile', href: '/my/profile', icon: User, exactMatch: false },
];

const publicNavItems = [
  { label: 'Events', href: '/student/campus/discover', icon: Calendar, exactMatch: false },
  { label: 'Projects', href: '/projects', icon: Compass, exactMatch: false },
  { label: 'Students', href: '/students', icon: Users, exactMatch: false },
  { label: 'Sign In', href: '/login', icon: User },
];

const adminNavItems = [
  { label: 'Club Hub', href: '/student/manage/club', icon: Compass },
  { label: 'Events', href: '/student/manage/events', icon: Calendar, exactMatch: false },
];

const shellStyles = `
  /* Retro-Fantasy Pixel-World Fest Theme Overrides (Dark Starry Navy Default) */
  .student-shell-wrapper {
    background-color: #060D21 !important;
    color: #F8FAFC !important;
    font-family: var(--nst-font-body, 'Inter', sans-serif);
  }

  .student-app-header {
    background-color: rgba(6, 13, 33, 0.9) !important;
    border-bottom: 1px solid rgba(148, 163, 184, 0.16) !important;
    color: #F8FAFC !important;
    backdrop-filter: blur(12px) !important;
  }

  .student-app-header .brand-logo-text {
    color: #F8FAFC !important;
  }

  .student-app-header .nav-link-item {
    color: rgba(248, 250, 252, 0.74) !important;
    font-family: var(--nst-font-editorial, 'Plus Jakarta Sans', 'Inter', sans-serif) !important;
    letter-spacing: 0.15em !important;
  }

  .student-app-header .nav-link-item:hover,
  .student-app-header .nav-link-item-active {
    color: #B6FF33 !important;
  }

  .campus-dropdown-menu {
    background: rgba(11, 23, 54, 0.98) !important;
    border: 1px solid rgba(148, 163, 184, 0.22) !important;
    box-shadow: 0 20px 48px -16px rgba(0, 0, 0, 0.8) !important;
    backdrop-filter: blur(12px);
  }

  .campus-dropdown-item {
    color: #CBD5E1 !important;
    border-bottom: 1px solid rgba(148, 163, 184, 0.1) !important;
    font-family: var(--nst-font-editorial, 'Plus Jakarta Sans', 'Inter', sans-serif) !important;
  }

  .campus-dropdown-item:hover {
    background: rgba(255, 255, 255, 0.06) !important;
    color: #B6FF33 !important;
  }

  .campus-dropdown-item.active {
    color: #B6FF33 !important;
    background: rgba(182, 255, 51, 0.08) !important;
  }

  .student-user-badge {
    background: transparent !important;
    color: #F8FAFC !important;
    border: 1.5px solid rgba(248, 250, 252, 0.42) !important;
    box-shadow: none !important;
    font-family: var(--nst-font-editorial, 'Plus Jakarta Sans', 'Inter', sans-serif) !important;
    letter-spacing: 0.14em !important;
    transition: background-color 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s cubic-bezier(0.22, 1, 0.36, 1), color 0.2s cubic-bezier(0.22, 1, 0.36, 1) !important;
  }

  .student-user-badge:hover {
    background: #B6FF33 !important;
    border-color: #B6FF33 !important;
    color: #060D21 !important;
    transform: none !important;
  }

  .student-bottom-nav {
    background-color: rgba(6, 13, 33, 0.94) !important;
    border-top: 1px solid rgba(148, 163, 184, 0.16) !important;
  }

  .student-bottom-nav .nav-link-item {
    color: #94A3B8 !important;
  }

  .student-bottom-nav .nav-link-item:hover,
  .student-bottom-nav .nav-link-item-active {
    color: #B6FF33 !important;
  }

  .student-theme-toggle-btn {
    border: 1px solid rgba(148, 163, 184, 0.28) !important;
    color: #F8FAFC !important;
    background-color: rgba(11, 23, 54, 0.5) !important;
    box-shadow: none !important;
  }

  .student-theme-toggle-btn:hover {
    border-color: #38BDF8 !important;
    color: #38BDF8 !important;
    box-shadow: none !important;
  }

  .student-notification-btn {
    border: 1px solid rgba(148, 163, 184, 0.28) !important;
    color: #F8FAFC !important;
    background-color: rgba(11, 23, 54, 0.5) !important;
  }

  .student-notification-btn:hover {
    border-color: #B6FF33 !important;
    color: #B6FF33 !important;
    box-shadow: none !important;
  }

  .student-notification-popover {
    background: #0B1736 !important;
    border: 1px solid rgba(56, 189, 248, 0.35) !important;
    box-shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.85) !important;
    color: #F8FAFC !important;
  }

  .student-notification-popover-header,
  .student-notification-popover-footer {
    background: #060D21 !important;
    border-color: rgba(148, 163, 184, 0.16) !important;
  }

  /* Warm Cream Editorial Light Theme Overrides */
  html.light .student-shell-wrapper {
    background-color: #F4F1EA !important;
    color: #111827 !important;
  }

  html.light .student-app-header {
    background-color: rgba(6, 13, 33, 0.92) !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12) !important;
    color: #F8FAFC !important;
  }

  html.light .student-app-header .brand-logo-text {
    color: #F8FAFC !important;
  }

  html.light .student-app-header .nav-link-item {
    color: rgba(248, 250, 252, 0.78) !important;
  }

  html.light .student-app-header .nav-link-item:hover,
  html.light .student-app-header .nav-link-item-active {
    color: #B6FF33 !important;
  }

  html.light .student-user-badge {
    background: transparent !important;
    color: #F8FAFC !important;
    border: 1.5px solid rgba(248, 250, 252, 0.45) !important;
    box-shadow: none !important;
  }

  html.light .student-user-badge:hover {
    background: #B6FF33 !important;
    border-color: #B6FF33 !important;
    color: #060D21 !important;
  }

  html.light .student-bottom-nav {
    background-color: rgba(244, 241, 234, 0.96) !important;
    border-top: 1px solid rgba(17, 24, 39, 0.14) !important;
  }

  html.light .student-bottom-nav .nav-link-item {
    color: #4B5563 !important;
  }

  html.light .student-bottom-nav .nav-link-item:hover,
  html.light .student-bottom-nav .nav-link-item-active {
    color: #0B1736 !important;
  }

  html.light .student-notification-dot {
    border-color: #060D21 !important;
  }

  html.light .student-notification-popover {
    background: #F4F1EA !important;
    border: 1px solid rgba(17, 24, 39, 0.2) !important;
    box-shadow: 0 24px 60px -20px rgba(6, 13, 33, 0.28) !important;
    color: #111827 !important;
  }

  html.light .student-notification-popover-header,
  html.light .student-notification-popover-footer {
    background: #ECE7DC !important;
    border-color: rgba(17, 24, 39, 0.14) !important;
  }

  html.light .student-notification-popover-header .popover-title,
  html.light .student-notification-empty-title,
  html.light .student-notification-item-title {
    color: #111827 !important;
  }

  html.light .student-notification-item {
    border-bottom-color: rgba(17, 24, 39, 0.1) !important;
  }
`;

export function StudentAppShell({ children }: { children: React.ReactNode }) {
  useRealtimeNotifications();
  const pathname = usePathname() || '';
  const { data: user } = useCurrentUser();
  const { isClubAdminMode } = useClubAdmin();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      const rAF = requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      });
      return () => cancelAnimationFrame(rAF);
    }
  }, [pathname]);

  const navItems = isClubAdminMode ? adminNavItems : (user ? studentNavItems : publicNavItems);

  const isActive = (item: { href: string; exactMatch?: boolean }) => {
    if (item.href === '/student/campus/discover') {
      return pathname === '/student/campus/discover' || pathname.startsWith('/student/campus/discover') || pathname.startsWith('/event/');
    }
    if (item.href === '/student/campus') {
      return pathname === '/student/campus' || pathname.startsWith('/student/campus/');
    }
    if (item.exactMatch === false) {
      return pathname === item.href || pathname.startsWith(`${item.href}/`);
    }
    return pathname === item.href;
  };

  const segments = pathname.split('/').filter(Boolean);
  const isDeepRoute = segments.length > (segments[1] === 'campus' || segments[1] === 'manage' ? 3 : 2);

  const isEditorial = pathname.startsWith('/student') || pathname.startsWith('/my') || pathname.startsWith('/projects') || pathname.startsWith('/students');
  const rawFirstName = user?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'STUDENT';
  const displayFirstName = rawFirstName.toUpperCase();

  const logoTargetHref = isClubAdminMode ? '/student/manage/club' : (user ? '/student/home' : '/login');

  return (
    <div className="min-h-screen flex flex-col font-sans pb-[64px] md:pb-0 bg-[#F8F9FA] text-[#0A0D14] dark:bg-[#050505] dark:text-[#F5F5F2] student-shell-wrapper">
      <style dangerouslySetInnerHTML={{ __html: shellStyles }} />
      
      {/* Global Header (Desktop & Mobile) */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#050505] border-b border-black/10 dark:border-[#F5F5F2]/15 text-[#0A0D14] dark:text-[#F5F5F2] backdrop-blur-md transform-gpu student-app-header">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-3 max-w-[1360px] mx-auto">
          
          {/* Brand & Mobile Back Button */}
          <div className="flex items-center gap-6">
            {isDeepRoute ? (
              <BackButton className="md:hidden" />
            ) : null}
            <Link
              aria-label="NST Events Home"
              href={logoTargetHref}
              className={clsx(
                "flex items-center gap-2.5 transition-all duration-200 hover:opacity-95 group",
                isDeepRoute ? "hidden md:flex" : "flex"
              )}
            >
              <div className="w-8 h-8 shrink-0 transition-transform duration-200 group-hover:scale-105">
                <NstPixelLogo className="w-8 h-8" />
              </div>
              <div className="flex flex-col leading-none select-none">
                <span className="font-pixel-display text-[24px] tracking-wider text-[#F8FAFC] leading-none brand-logo-text">
                  NST EVENTS
                </span>
                <span className="font-editorial text-[8px] font-semibold uppercase tracking-[0.22em] text-[#38BDF8] mt-0.5">
                  NST • PUNE
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-8">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 text-[11px] font-['JetBrains_Mono',monospace] font-bold tracking-widest uppercase">
              {!isClubAdminMode ? (
                user ? (
                  <>
                    <Link
                      aria-current={isActive({ href: '/student/home' }) ? 'page' : undefined}
                      href="/student/home"
                      className={clsx(
                        "transition-colors duration-200 nav-link-item", 
                        isActive({ href: '/student/home' }) ? "text-[#0057FF] nav-link-item-active" : "text-[#a0a4b8] hover:text-[#0057FF]"
                      )}
                    >
                      HOME
                    </Link>

                    <div className="relative group/campus">
                      <Link
                        aria-current={isActive({ href: '/student/campus', exactMatch: false }) ? 'page' : undefined}
                        href="/student/campus"
                        className={clsx(
                          "transition-colors duration-200 nav-link-item flex items-center gap-1.5 py-1", 
                          isActive({ href: '/student/campus', exactMatch: false }) ? "text-[#0057FF] nav-link-item-active" : "text-[#a0a4b8] hover:text-[#0057FF]"
                        )}
                      >
                        <span>CAMPUS</span>
                        <ChevronDown className="w-3 h-3 transition-transform duration-200 group-hover/campus:rotate-180 opacity-70 group-hover/campus:opacity-100" />
                      </Link>

                      {/* Dropdown Menu */}
                      <div className="campus-dropdown-menu absolute top-full left-0 w-44 bg-[#0d0e12] border-2 border-white/20 shadow-[4px_4px_0px_#0057FF] opacity-0 invisible group-hover/campus:opacity-100 group-hover/campus:visible focus-within:opacity-100 focus-within:visible transition-all duration-150 z-50 before:content-[''] before:absolute before:-top-2 before:left-0 before:right-0 before:h-2">
                        <Link
                          href="/student/campus/discover"
                          className={clsx(
                            "campus-dropdown-item block px-4 py-2.5 text-[11px] font-['JetBrains_Mono',monospace] font-bold tracking-widest border-b border-white/10 transition-colors uppercase",
                            pathname === '/student/campus/discover' || pathname.startsWith('/student/campus/discover') || pathname.startsWith('/event/')
                              ? "active text-[#0057FF] bg-white/5"
                              : "text-[#a0a4b8] hover:text-white hover:bg-[#0057FF]"
                          )}
                        >
                          DISCOVER
                        </Link>
                        <Link
                          href="/student/campus/clubs"
                          className={clsx(
                            "campus-dropdown-item block px-4 py-2.5 text-[11px] font-['JetBrains_Mono',monospace] font-bold tracking-widest border-b-0 transition-colors uppercase",
                            pathname === '/student/campus/clubs' || pathname.startsWith('/student/campus/clubs')
                              ? "active text-[#0057FF] bg-white/5"
                              : "text-[#a0a4b8] hover:text-white hover:bg-[#0057FF]"
                          )}
                        >
                          CLUBS
                        </Link>
                      </div>
                    </div>

                    <Link
                      aria-current={isActive({ href: '/student/events' }) ? 'page' : undefined}
                      href="/student/events"
                      className={clsx(
                        "transition-colors duration-200 nav-link-item", 
                        isActive({ href: '/student/events' }) ? "text-[#0057FF] nav-link-item-active" : "text-[#a0a4b8] hover:text-[#0057FF]"
                      )}
                    >
                      MY EVENTS
                    </Link>

                    <Link
                      aria-current={isActive({ href: '/projects', exactMatch: false }) ? 'page' : undefined}
                      href="/projects"
                      className={clsx(
                        "transition-colors duration-200 nav-link-item", 
                        isActive({ href: '/projects', exactMatch: false }) ? "text-[#0057FF] nav-link-item-active" : "text-[#a0a4b8] hover:text-[#0057FF]"
                      )}
                    >
                      PROJECTS
                    </Link>

                    <Link
                      aria-current={isActive({ href: '/students', exactMatch: false }) ? 'page' : undefined}
                      href="/students"
                      className={clsx(
                        "transition-colors duration-200 nav-link-item", 
                        isActive({ href: '/students', exactMatch: false }) ? "text-[#0057FF] nav-link-item-active" : "text-[#a0a4b8] hover:text-[#0057FF]"
                      )}
                    >
                      STUDENTS
                    </Link>
                  </>
                ) : (
                  <>
                    <div className="relative group/campus">
                      <Link
                        aria-current={isActive({ href: '/student/campus', exactMatch: false }) ? 'page' : undefined}
                        href="/student/campus"
                        className={clsx(
                          "transition-colors duration-200 nav-link-item flex items-center gap-1.5 py-1", 
                          isActive({ href: '/student/campus', exactMatch: false }) ? "text-[#0057FF] nav-link-item-active" : "text-[#a0a4b8] hover:text-[#0057FF]"
                        )}
                      >
                        <span>CAMPUS</span>
                        <ChevronDown className="w-3 h-3 transition-transform duration-200 group-hover/campus:rotate-180 opacity-70 group-hover/campus:opacity-100" />
                      </Link>

                      {/* Dropdown Menu */}
                      <div className="campus-dropdown-menu absolute top-full left-0 w-44 bg-[#0d0e12] border-2 border-white/20 shadow-[4px_4px_0px_#0057FF] opacity-0 invisible group-hover/campus:opacity-100 group-hover/campus:visible focus-within:opacity-100 focus-within:visible transition-all duration-150 z-50 before:content-[''] before:absolute before:-top-2 before:left-0 before:right-0 before:h-2">
                        <Link
                          href="/student/campus/discover"
                          className={clsx(
                            "campus-dropdown-item block px-4 py-2.5 text-[11px] font-['JetBrains_Mono',monospace] font-bold tracking-widest border-b border-white/10 transition-colors uppercase",
                            pathname === '/student/campus/discover' || pathname.startsWith('/student/campus/discover') || pathname.startsWith('/event/')
                              ? "active text-[#0057FF] bg-white/5"
                              : "text-[#a0a4b8] hover:text-white hover:bg-[#0057FF]"
                          )}
                        >
                          DISCOVER
                        </Link>
                        <Link
                          href="/student/campus/clubs"
                          className={clsx(
                            "campus-dropdown-item block px-4 py-2.5 text-[11px] font-['JetBrains_Mono',monospace] font-bold tracking-widest border-b-0 transition-colors uppercase",
                            pathname === '/student/campus/clubs' || pathname.startsWith('/student/campus/clubs')
                              ? "active text-[#0057FF] bg-white/5"
                              : "text-[#a0a4b8] hover:text-white hover:bg-[#0057FF]"
                          )}
                        >
                          CLUBS
                        </Link>
                      </div>
                    </div>

                    <Link
                      aria-current={isActive({ href: '/projects', exactMatch: false }) ? 'page' : undefined}
                      href="/projects"
                      className={clsx(
                        "transition-colors duration-200 nav-link-item", 
                        isActive({ href: '/projects', exactMatch: false }) ? "text-[#0057FF] nav-link-item-active" : "text-[#a0a4b8] hover:text-[#0057FF]"
                      )}
                    >
                      PROJECTS
                    </Link>

                    <Link
                      aria-current={isActive({ href: '/students', exactMatch: false }) ? 'page' : undefined}
                      href="/students"
                      className={clsx(
                        "transition-colors duration-200 nav-link-item", 
                        isActive({ href: '/students', exactMatch: false }) ? "text-[#0057FF] nav-link-item-active" : "text-[#a0a4b8] hover:text-[#0057FF]"
                      )}
                    >
                      STUDENTS
                    </Link>
                  </>
                )
              ) : (
                <>
                  <Link aria-current={isActive({ href: '/student/manage/club' }) ? 'page' : undefined} href="/student/manage/club" className={clsx(
                    "pb-1 transition-all duration-200 nav-link-item", 
                    isActive({ href: '/student/manage/club' }) ? "text-[#0057FF] border-b-2 border-[#0057FF] nav-link-item-active" : "text-[#a0a4b8] hover:text-[#0057FF]"
                  )}>
                    Club Hub
                  </Link>
                  <Link aria-current={isActive({ href: '/student/manage/events', exactMatch: false }) ? 'page' : undefined} href="/student/manage/events" className={clsx(
                    "pb-1 transition-all duration-200 nav-link-item", 
                    isActive({ href: '/student/manage/events', exactMatch: false }) ? "text-[#0057FF] border-b-2 border-[#0057FF] nav-link-item-active" : "text-[#a0a4b8] hover:text-[#0057FF]"
                  )}>
                    Events
                  </Link>
                </>
              )}
            </nav>

            <div className="flex items-center gap-3 md:gap-4">
              {(!user || isPlatformAdmin(user) || isFacultyAdmin(user)) && (
                <Link
                  href="/admin"
                  className="hidden md:inline-flex items-center text-[10px] font-mono font-bold text-zinc-600 dark:text-[#a0a4b8] hover:text-[#0057FF] border border-black/20 dark:border-white/20 px-2.5 py-1 uppercase tracking-wider transition-colors"
                >
                  ADMIN OPS &rarr;
                </Link>
              )}
              <ClubAdminToggle />

              {/* Theme Toggle (Light / Dark Mode) */}
              {mounted ? (
                <button
                  type="button"
                  onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
                  aria-label={`Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`}
                  title={`Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} mode`}
                  style={{ width: '36px', height: '36px', borderRadius: 0 }}
                  className="flex items-center justify-center border-2 border-black/25 dark:border-[#F5F5F2]/25 text-black dark:text-[#ffffff] cursor-pointer transition-all hover:border-black dark:hover:border-white hover:shadow-[3px_3px_0px_#000000] dark:hover:shadow-[3px_3px_0px_#ffffff] student-theme-toggle-btn"
                >
                  {resolvedTheme === 'light' ? (
                    <Moon size={17} strokeWidth={2} />
                  ) : (
                    <Sun size={17} strokeWidth={2} />
                  )}
                </button>
              ) : (
                <div style={{ width: '36px', height: '36px' }} />
              )}

              {/* Notifications */}
              {user && <StudentNotificationPopover />}

              {/* User Badge or Sign In button */}
              {user ? (
                <Link aria-label="User Profile" href="/my/profile" className="hidden md:flex items-center gap-2 group">
                  <div
                    title={displayFirstName}
                    className="font-['JetBrains_Mono',monospace] text-[11px] font-bold tracking-wider text-[#ffffff] bg-[#0057FF] px-3.5 py-1.5 uppercase shadow-[3px_3px_0px_#000000] dark:shadow-[3px_3px_0px_#ffffff] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 max-w-[140px] truncate student-user-badge"
                  >
                    {displayFirstName}
                  </div>
                </Link>
              ) : (
                <Link aria-label="Sign In" href="/login" className="hidden md:flex items-center gap-2 group">
                  <div className="font-['JetBrains_Mono',monospace] text-[11px] font-bold tracking-wider text-[#ffffff] bg-[#0057FF] px-3.5 py-1.5 uppercase shadow-[3px_3px_0px_#000000] dark:shadow-[3px_3px_0px_#ffffff] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5">
                    SIGN IN
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className={clsx("grow flex flex-col w-full", isEditorial ? "" : "max-w-[1440px] mx-auto")}>
        {children}
      </div>

      {/* Global Student Footer */}
      <StudentFooter />

      {/* Mobile Bottom Navigation (Hidden on Desktop & Deep Routes) */}
      <nav className={clsx(
        "fixed bottom-0 w-full bg-white/95 dark:bg-[#050505] border-t border-black/10 dark:border-[#F5F5F2]/15 z-50 md:hidden backdrop-blur-md student-bottom-nav",
        isDeepRoute && "hidden"
      )}>
        <div className="flex justify-around items-center h-[64px]">
          {navItems.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={clsx(
                  "flex flex-col items-center justify-center w-full h-full relative transition-colors nav-link-item",
                  active ? "text-[#0057FF] nav-link-item-active" : "text-zinc-600 dark:text-[#a0a4b8] hover:text-[#0057FF]"
                )}
              >
                <item.icon className="w-6 h-6" strokeWidth={active ? 2.5 : 2} />
                <span
                  className="font-['JetBrains_Mono',monospace] text-[9px] mt-1 uppercase tracking-widest font-bold"
                >
                  {item.label}
                </span>
                {active && (
                  <div className="absolute top-0 w-1/2 h-0.5 bg-[#0057FF]"></div>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

    </div>
  );
}
