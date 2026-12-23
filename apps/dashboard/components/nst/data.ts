export type EventTrackCategory =
  | 'ALL'
  | 'HACKATHON'
  | 'WORKSHOP'
  | 'SPRINT'
  | 'ROBOTICS'
  | 'CLOUD'
  | 'DESIGN'
  | 'OPENSOURCE'
  | 'FEST'
  | 'MUSIC'
  | 'ESPORTS'
  | 'TECH'
  | 'ART'
  | 'COMPETITION'
  | 'CULTURAL'
  | 'SEMINAR'
  | 'SPORTS'
  | 'MEETUP'
  | 'OTHER';

export const FEST_CONFIG = {
  eyebrow: 'NEWTON SCHOOL OF TECHNOLOGY PRESENTS',
  name: 'NST EVENTS',
  titleCaseName: 'NST Events',
  shortMark: 'NST EVENTS',
  edition: 'ALL YEAR • 2026',
  city: 'Pune',
  heroTagline: 'YEAR-ROUND CAMPUS EVENTS',
  heroDateLocation: 'Pune Campus',
  heroScheduleCue: 'VIEW FULL CALENDAR',
  campusLabel: 'OUR CAMPUS • PUNE',
  tagline: 'SAME PEOPLE. NEW WORLD.',
  institution: 'Newton School of Technology, Pune',
  scheduleCue: 'ALL YEAR • EVENTS & SHOWCASES',
  contactEmail: 'support@nstsdc.com',
  guide: {
    badge: 'CAMPUS GUIDE',
    quote: 'Your first stop starts here.',
    intro:
      'Year-round hackathons, cultural nights, sports leagues, and student club showcases at Newton School of Technology, Pune — all verified on one official campus portal.',
    avatarSrc: '/images/campus-guide-avatar.jpg',
  },
  headliner: {
    line1: 'HEADLINER',
    line2: 'REVEAL SOON',
    meta: 'LIVE SHOWCASE • ADYPU CAMPUS • MAIN STAGE',
    tags: ['Stand-up', 'Music'],
    imageSrc: '/images/crowd-recap.jpg',
    imageAlt: 'High-energy college stage bathed in purple and cyan spotlight beams',
  },
  stats: [
    { value: 365, suffix: '', label: 'DAYS' },
    { value: 17, suffix: '+', label: 'EVENTS' },
    { value: 4, suffix: '+', label: 'CATEGORIES' },
    { value: 10, suffix: '+', label: 'CLUBS' },
    { value: 500, suffix: '+', label: 'STUDENTS' },
  ],
} as const;

export interface ProShowNightItem {
  id: string;
  dayEyebrow: string;
  title: string;
  subtitle: string;
  accentHex: string;
  islandSrc: string;
  islandAlt: string;
  floatClass: string;
  tags: string[];
}

export const PRO_SHOW_NIGHTS: ProShowNightItem[] = [
  {
    id: 'dj-night',
    dayEyebrow: 'DAY 1 • FRI',
    title: 'DJ Night',
    subtitle: 'Bass drops, cyan lasers, and midnight euphoria under the main fortress sky.',
    accentHex: '#38BDF8',
    islandSrc: '/images/proshow-dj-island.jpg',
    islandAlt: 'Floating pixel-art castle DJ Night stage island',
    floatClass: 'animate-island-a',
    tags: ['Live DJ set', 'Laser arena', 'Music'],
  },
  {
    id: 'band-night',
    dayEyebrow: 'DAY 2 • SAT',
    title: 'Band Night',
    subtitle: 'Open-air riffs, acoustic anthems, and golden spotlights across the amphitheatre.',
    accentHex: '#F59E0B',
    islandSrc: '/images/proshow-band-island.jpg',
    islandAlt: 'Floating pixel-art concert Band Night stage island',
    floatClass: 'animate-island-b',
    tags: ['Live band', 'Indie rock', 'Open air'],
  },
  {
    id: 'star-night',
    dayEyebrow: 'DAY 3 • SUN',
    title: 'Star Night',
    subtitle: 'Headline performances, comedy sets, and the closing spectacle of the season.',
    accentHex: '#B6FF33',
    islandSrc: '/images/proshow-star-island.jpg',
    islandAlt: 'Floating pixel-art Star Night spotlight stage island',
    floatClass: 'animate-island-c',
    tags: ['Stand-up', 'Headliner', 'Finale'],
  },
];

export interface FestEventCardData {
  id: string;
  slug?: string;
  title: string;
  categoryLabel: string;
  format: 'SOLO' | 'TEAM';
  description: string;
  imageSrc?: string;
  imageAlt: string;
  footerLabel: string;
  accentHex: string;
  venue?: string;
  dateLabel?: string;
  clubName?: string;
  registrationStatus?: string;
  isLiveBackendEvent: boolean;
}

/**
 * Day 0 to Day 3 schedule strip cards (Warm Cream #F4F1EA).
 */
export interface DayScheduleCardItem {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  sessionsLabel: string;
  imageSrc: string;
  imageAlt: string;
  accentHex: string;
}

export const DAY_SCHEDULE_CARDS: DayScheduleCardItem[] = [
  {
    id: 'day-0',
    eyebrow: 'DAY 0 • THU 19 NOV',
    title: 'DevForge',
    summary: 'Kickoff workshops, problem statements, and midnight build sprints across the campus labs.',
    sessionsLabel: '2 SESSIONS',
    imageSrc: '/images/day-0-devforge.jpg',
    imageAlt: 'Pixel-art sunlit terrace workbench with glowing code laptop for Day 0 DevForge',
    accentHex: '#38BDF8',
  },
  {
    id: 'day-1',
    eyebrow: 'DAY 1 • FRI 20 NOV',
    title: 'Ignite',
    summary: 'Opening ceremony, cultural qualifiers, esports group stages, and the opening DJ Night.',
    sessionsLabel: '9 SESSIONS',
    imageSrc: '/images/day-1-ignite.jpg',
    imageAlt: 'Pixel-art twilight amphitheatre stage lit by golden fire braziers for Day 1 Ignite',
    accentHex: '#F59E0B',
  },
  {
    id: 'day-2',
    eyebrow: 'DAY 2 • SAT 21 NOV',
    title: 'The Battlefield',
    summary: 'Head-to-head dance cyphers, band wars, LAN semi-finals, and the open-air Band Night.',
    sessionsLabel: '9 SESSIONS',
    imageSrc: '/images/day-2-battlefield.jpg',
    imageAlt: 'Pixel-art competitive coliseum arena with crossed swords for Day 2 The Battlefield',
    accentHex: '#38BDF8',
  },
  {
    id: 'day-3',
    eyebrow: 'DAY 3 • SUN 22 NOV',
    title: 'The Grand Finale',
    summary: 'Championship finals, prize ceremonies, stand-up comedy, and the closing Star Night headliner.',
    sessionsLabel: '11 SESSIONS',
    imageSrc: '/images/day-3-finale.jpg',
    imageAlt: 'Pixel-art golden championship trophy stage for Day 3 The Grand Finale',
    accentHex: '#B6FF33',
  },
];

/**
 * Editorial showcase cards displayed on the landing page ONLY when the backend
 * returns no published events (e.g., offline preview or pre-launch state).
 * Live API events never fabricate prize pools.
 */
export const SHOWCASE_FEST_EVENTS: FestEventCardData[] = [
  {
    id: 'showcase-hacknst',
    title: 'HackNST 36H',
    categoryLabel: 'TECH',
    format: 'TEAM',
    description:
      'Build real AI systems, developer tools, and full-stack campus utilities in a non-stop 36-hour sprint.',
    imageSrc: '/images/event-tech.jpg',
    imageAlt: 'Pixel-art midnight hackathon tech lab',
    footerLabel: '₹50,000 IN PRIZES',
    accentHex: '#B6FF33',
    venue: 'Innovation Labs · Block 1',
    dateLabel: 'JAN 2026',
    clubName: 'NST SDC',
    isLiveBackendEvent: false,
  },
  {
    id: 'showcase-echoes',
    title: 'Battle of Echoes',
    categoryLabel: 'CULTURAL',
    format: 'TEAM',
    description:
      'Clash of campus bands and synth-driven duos competing live under the starry amphitheatre sky.',
    imageSrc: '/images/event-music.jpg',
    imageAlt: 'Pixel-art starry rooftop music stage',
    footerLabel: '₹35,000 IN PRIZES',
    accentHex: '#38BDF8',
    venue: 'Open Amphitheatre',
    dateLabel: 'FEB 2026',
    clubName: 'Soundwave Guild',
    isLiveBackendEvent: false,
  },
  {
    id: 'showcase-clutch',
    title: 'Valorant Showdown',
    categoryLabel: 'ESPORTS',
    format: 'TEAM',
    description:
      'Five-stack tactical brackets fought on LAN stage monitors with live shoutcasting and finals.',
    imageSrc: '/images/event-esports.jpg',
    imageAlt: 'Pixel-art cyber esports arena',
    footerLabel: '₹40,000 IN PRIZES',
    accentHex: '#B6FF33',
    venue: 'Arena Lab 1',
    dateLabel: 'MAR 2026',
    clubName: 'Esports Collective',
    isLiveBackendEvent: false,
  },
  {
    id: 'showcase-canvas',
    title: 'Pixel & Ink Jam',
    categoryLabel: 'ARTS',
    format: 'SOLO',
    description:
      'Rapid digital art, poster craft, and UI design challenge judged on visual storytelling and polish.',
    imageSrc: '/images/event-art.jpg',
    imageAlt: 'Pixel-art campus art and design pavilion',
    footerLabel: '₹20,000 IN PRIZES',
    accentHex: '#F59E0B',
    venue: 'Design Pavilion · Block 2',
    dateLabel: 'APR 2026',
    clubName: 'Design Studio',
    isLiveBackendEvent: false,
  },
  {
    id: 'showcase-dance',
    title: 'Street Cypher Finals',
    categoryLabel: 'SPORTS',
    format: 'TEAM',
    description:
      'High-energy athletic showcase, crew choreography, and campus knockout brackets under floodlights.',
    imageAlt: 'Pixel-art neon arena stage',
    footerLabel: '₹50,000 IN PRIZES',
    accentHex: '#F59E0B',
    venue: 'Main Plaza Stage',
    dateLabel: 'AUG 2026',
    clubName: 'Athletics & Choreo',
    isLiveBackendEvent: false,
  },
  {
    id: 'showcase-film',
    title: 'Frame by Frame',
    categoryLabel: 'CULTURAL',
    format: 'TEAM',
    description:
      'Short-film premiere and stage monologue showcase scored on story, lighting, and craft.',
    imageAlt: 'Pixel-art starry outdoor film and theatre stage',
    footerLabel: '₹25,000 IN PRIZES',
    accentHex: '#38BDF8',
    venue: 'Auditorium A · Block 1',
    dateLabel: 'OCT 2026',
    clubName: 'Cinema & Drama Club',
    isLiveBackendEvent: false,
  },
];

export function resolveEventImage(eventType?: string | null): { src: string; alt: string; accent: string } {
  const type = (eventType || '').toUpperCase();
  if (type === 'CULTURAL' || type === 'MUSIC') {
    return { src: '/images/event-music.jpg', alt: 'Pixel-art rooftop music stage', accent: '#38BDF8' };
  }
  if (type === 'SPORTS' || type === 'ESPORTS' || type === 'COMPETITION') {
    return { src: '/images/event-esports.jpg', alt: 'Pixel-art competitive arena', accent: '#B6FF33' };
  }
  if (type === 'MEETUP' || type === 'ART' || type === 'DESIGN') {
    return { src: '/images/event-art.jpg', alt: 'Pixel-art campus art pavilion', accent: '#F59E0B' };
  }
  return { src: '/images/event-tech.jpg', alt: 'Pixel-art midnight tech hackathon lab', accent: '#38BDF8' };
}

export const FEST_FAQS = [
  {
    q: 'Who can sign in and register for events?',
    a: 'Access is open to verified institutional Google accounts: @adypu.edu.in for students and @newtonschool.co for faculty and staff. Every registration is domain-validated directly on the backend.',
  },
  {
    q: 'How do I get my Event Pass and mark attendance?',
    a: 'Once you register for an event, your pass appears under My Events. At the venue, scan the rotating 30-second dynamic QR code projected by organizers to verify your attendance inside the campus geofence.',
  },
  {
    q: 'Can I register solo or with a team?',
    a: 'Both formats are supported. Each event card displays whether it is SOLO or TEAM. Team events let captains create a squad, invite teammates via institutional search, and track minimum team requirements.',
  },
  {
    q: 'What happens if an event fills up?',
    a: 'When an event hits capacity, new entries join the waitlist automatically in order. If a registered participant or full team cancels, the next eligible waitlisted spot promotes automatically with a notification.',
  },
  {
    q: 'Are Pro-Show nights included with student registration?',
    a: 'Day 1 DJ Night, Day 2 Band Night, and Day 3 Star Night take place at the main ADYPU Pune campus grounds. Entry guidelines and pass windows are shared through the student portal and official announcements.',
  },
  {
    q: 'Where can I find event timings, venues, and club pages?',
    a: 'Visit Discover Events to search and filter every published session, open Clubs for community rosters and hosted events, or check My Events to toggle between your upcoming list and calendar view.',
  },
];

/* Legacy exports retained for backward compatibility with student/home & shared imports */
export interface CampusEventItem {
  id: string;
  slug: string;
  title: string;
  club: string;
  category: Exclude<EventTrackCategory, 'ALL'>;
  format: 'SOLO' | 'TEAM';
  teamSize?: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  geofence: string;
  tagline: string;
  description: string;
  xpReward: number;
  seatsTaken: number;
  seatsTotal: number;
  status: 'OPEN' | 'FILLING FAST' | 'LIVE NOW' | 'WAITLIST';
}

export interface CampusClubItem {
  id: string;
  name: string;
  shortCode: string;
  category: string;
  tagline: string;
  members: number;
  eventsHosted: number;
  accent: string;
  kind: string;
  leadRole: string;
}

export const CAMPUS_EVENTS: CampusEventItem[] = [
  {
    id: 'hacknst-2026',
    slug: 'hacknst-2026',
    title: 'HackNST 36H',
    club: 'NST SDC',
    category: 'HACKATHON',
    format: 'TEAM',
    teamSize: '2–4 Builders',
    dateLabel: '14–15 JAN',
    timeLabel: '09:00 AM IST',
    venue: 'Auditorium A · Block 1',
    geofence: '120m radius · Verified',
    tagline: 'Thirty-six hours. Real systems. Ship before dawn.',
    description:
      'Flagship campus hackathon where NST student squads build autonomous AI workflows, developer tools, and full-stack campus utilities.',
    xpReward: 450,
    seatsTaken: 214,
    seatsTotal: 250,
    status: 'FILLING FAST',
  },
  {
    id: 'rag-systems-lab',
    slug: 'rag-systems-lab',
    title: 'RAG & Agent Lab',
    club: 'AI / ML Guild',
    category: 'WORKSHOP',
    format: 'SOLO',
    dateLabel: '18 JAN',
    timeLabel: '04:30 PM IST',
    venue: 'AI Lab 3 · Floor 2',
    geofence: '60m radius · Verified',
    tagline: 'Move past toy prompts. Measure retrieval, latency & evals.',
    description:
      'Hands-on engineering workshop covering hybrid vector search, tool-calling guards, structured outputs, and live evaluation harnesses.',
    xpReward: 180,
    seatsTaken: 78,
    seatsTotal: 100,
    status: 'OPEN',
  },
  {
    id: 'cp-midnight-sprint',
    slug: 'cp-midnight-sprint',
    title: 'CodeSprint #14',
    club: 'CP Collective',
    category: 'SPRINT',
    format: 'SOLO',
    dateLabel: '21 JAN',
    timeLabel: '08:00 PM IST',
    venue: 'Coding Arena · Lab 1',
    geofence: '80m radius · Verified',
    tagline: 'Six algorithmic rounds. One ticking clock.',
    description:
      'Timed campus contest featuring dynamic programming, graph theory, and segment trees.',
    xpReward: 220,
    seatsTaken: 142,
    seatsTotal: 150,
    status: 'FILLING FAST',
  },
  {
    id: 'bot-arena-build',
    slug: 'bot-arena-build',
    title: 'BotLab Showcase',
    club: 'Robotics & IoT',
    category: 'ROBOTICS',
    format: 'TEAM',
    teamSize: '2–5 Makers',
    dateLabel: '25 JAN',
    timeLabel: '02:00 PM IST',
    venue: 'Maker Court · Ground',
    geofence: '100m radius · Verified',
    tagline: 'Sensors, firmware, and autonomous line runners.',
    description:
      'Hardware sprint and campus demo day showcasing ESP32 mesh networks, drone telemetry rigs, and custom PCB prototypes.',
    xpReward: 300,
    seatsTaken: 64,
    seatsTotal: 80,
    status: 'OPEN',
  },
  {
    id: 'k8s-observability',
    slug: 'k8s-observability',
    title: 'Zero-Downtime Jam',
    club: 'Cloud & Systems',
    category: 'CLOUD',
    format: 'SOLO',
    dateLabel: '29 JAN',
    timeLabel: '05:00 PM IST',
    venue: 'Systems Lab 2',
    geofence: '60m radius · Verified',
    tagline: 'Containers, traces, and rolling deploys on real clusters.',
    description:
      'Deploy a multi-service stack behind ingress with metrics, structured logging, and automated health checks.',
    xpReward: 200,
    seatsTaken: 55,
    seatsTotal: 90,
    status: 'OPEN',
  },
  {
    id: 'design-systems-clinic',
    slug: 'design-systems-clinic',
    title: 'UI Craft Clinic',
    club: 'Design Studio',
    category: 'DESIGN',
    format: 'SOLO',
    dateLabel: '02 FEB',
    timeLabel: '03:30 PM IST',
    venue: 'Studio Pod · Block 2',
    geofence: '50m radius · Verified',
    tagline: 'Typography, tokens, motion, and accessible contrast.',
    description:
      'Live critique and component-building session translating editorial layouts into responsive CSS and accessible React primitives.',
    xpReward: 160,
    seatsTaken: 48,
    seatsTotal: 60,
    status: 'OPEN',
  },
];

export const CAMPUS_CLUBS: CampusClubItem[] = [
  {
    id: 'nst-sdc',
    name: 'NST SDC',
    shortCode: 'SDC',
    category: 'Software & Infra',
    tagline: 'Student Developer Community building campus platforms, hackathons, and open-source tools.',
    members: 412,
    eventsHosted: 34,
    accent: '#B6FF33',
    kind: 'HACKATHON',
    leadRole: 'CLUB_ADMIN',
  },
  {
    id: 'ai-guild',
    name: 'AI / ML Guild',
    shortCode: 'AIM',
    category: 'Applied AI',
    tagline: 'Weekly paper readings, model fine-tuning sprints, RAG evaluations, and agent engineering.',
    members: 286,
    eventsHosted: 22,
    accent: '#38BDF8',
    kind: 'AI',
    leadRole: 'CORE_MEMBER',
  },
  {
    id: 'cp-collective',
    name: 'CP Collective',
    shortCode: 'CPC',
    category: 'Algorithms',
    tagline: 'Structured problem sets, ICPC prep cohorts, and high-tempo bi-weekly contests.',
    members: 334,
    eventsHosted: 41,
    accent: '#F59E0B',
    kind: 'SPRINT',
    leadRole: 'CLUB_ADMIN',
  },
  {
    id: 'robotics-lab',
    name: 'Robotics & IoT',
    shortCode: 'BOT',
    category: 'Hardware',
    tagline: 'Autonomous rovers, flight controllers, embedded Rust, and hardware hack nights.',
    members: 168,
    eventsHosted: 18,
    accent: '#FB7185',
    kind: 'ROBOTICS',
    leadRole: 'CORE_MEMBER',
  },
  {
    id: 'cloud-systems',
    name: 'Cloud & Systems',
    shortCode: 'SYS',
    category: 'DevOps & Linux',
    tagline: 'Kubernetes clusters, eBPF labs, self-hosting, CI/CD pipelines, and SRE drills.',
    members: 192,
    eventsHosted: 15,
    accent: '#38BDF8',
    kind: 'CLOUD',
    leadRole: 'MEMBER',
  },
  {
    id: 'design-studio',
    name: 'Design Studio',
    shortCode: 'UXD',
    category: 'Product & Craft',
    tagline: 'Editorial systems, typography clinics, motion prototypes, and UI accessibility audits.',
    members: 145,
    eventsHosted: 19,
    accent: '#B6FF33',
    kind: 'DESIGN',
    leadRole: 'MEMBER',
  },
];

export const PLATFORM_FAQS = FEST_FAQS;
