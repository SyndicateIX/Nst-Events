import React from 'react';
import type { Metadata } from 'next';
import { API_BASE_URL } from '@/lib/api';
import { LandingExperience, type LivePublicEventInput } from '@/components/nst/LandingExperience';

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://events.nstsdc.org';

export const metadata: Metadata = {
  title: 'NST Events — Official Campus Events & Clubs | Newton School of Technology',
  description:
    'NST Events is the unified campus event management, multi-club operations, dynamic QR attendance, and leaderboard platform for Newton School of Technology (NST) at ADYPU Pune.',
  keywords: [
    'NST Events',
    'Newton School of Technology',
    'NST SDC',
    'NST ADYPU',
    'Campus Events',
    'Hackathons Pune',
    'Dynamic QR Attendance',
    'Year-Round Campus Events',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'NST Events — Official Campus Events & Clubs | Newton School of Technology',
    description:
      'One campus ecosystem for every club, hackathon, workshop, sprint, and verified QR check-in at Newton School of Technology, Pune.',
    url: siteUrl,
    siteName: 'NST Events',
    images: [{ url: '/icon.png', width: 512, height: 512, alt: 'NST Events — Newton School of Technology' }],
    type: 'website',
    locale: 'en_IN',
  },
};

async function getPublicEvents(): Promise<LivePublicEventInput[]> {
  const apiBase =
    API_BASE_URL && API_BASE_URL.startsWith('http')
      ? API_BASE_URL
      : process.env.INTERNAL_API_URL && process.env.INTERNAL_API_URL.startsWith('http')
        ? process.env.INTERNAL_API_URL
        : process.env.NODE_ENV === 'production'
          ? (process.env.INTERNAL_SERVICE_URL || '')
          : 'http://localhost:3001';

  if (!apiBase) return [];

  try {
    const res = await fetch(`${apiBase}/v1/events/public?limit=8`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(2000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.data) ? (data.data as LivePublicEventInput[]) : [];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const events = await getPublicEvents();

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Featured NST Campus Events & Hackathons',
    description: 'Upcoming technical events and hackathons hosted at Newton School of Technology.',
    itemListElement: events.map((ev, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Event',
        name: ev.title,
        description: ev.description || undefined,
        startDate: ev.start_time,
        url: ev.slug ? `${siteUrl}/event/${ev.slug}` : undefined,
        location: {
          '@type': 'Place',
          name: ev.location_name || 'Newton School of Technology, ADYPU Campus, Pune',
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <LandingExperience liveEvents={events} />
    </>
  );
}
