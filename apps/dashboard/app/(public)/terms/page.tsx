import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service | NST Events',
  description:
    'Terms of Service governing the use of NST Events, the official campus event platform for Newton School of Technology, ADYPU Pune.',
};

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing or signing in to NST Events (https://nst-events-kappa.vercel.app), you agree to be bound by these Terms of Service and all applicable institutional policies of Newton School of Technology, ADYPU Pune.',
  },
  {
    title: '2. Eligibility & Institutional Accounts',
    body: 'Authentication is restricted to verified institutional Google Workspace accounts (@adypu.edu.in for students and @newtonschool.co for faculty/administrators). You are responsible for maintaining the security of your account and all activity carried out under it.',
  },
  {
    title: '3. Acceptable Use',
    body: 'You agree to use NST Events solely for legitimate campus activities including discovering events, registering for sessions, managing clubs, and verifying attendance. Misuse of QR check-in codes, impersonation, automated scraping, or disrupting platform services is prohibited.',
  },
  {
    title: '4. Event Registration & Attendance',
    body: 'Event capacities, eligibility rules, schedules, and attendance requirements are set by the respective student clubs and faculty organizers. Check-in records generated through NST Events are subject to organizer verification.',
  },
  {
    title: '5. Content & Intellectual Property',
    body: 'Club descriptions, event media, and student project submissions remain the property of their respective creators, who grant NST Events a non-exclusive license to display them on the platform for campus visibility.',
  },
  {
    title: '6. Google Sign-In & Data Usage',
    body: 'We request only basic Google profile scopes (openid, email, profile) to authenticate your institutional identity and display your name and avatar inside the app. We do not sell your personal information or access private Google Drive, Gmail, or Calendar data.',
  },
  {
    title: '7. Service Availability & Changes',
    body: 'NST Events is operated by Syndicate IX for the NST campus community and provided "as is" without warranties of uninterrupted availability. We may update these terms as the platform evolves; continued use constitutes acceptance of the revised terms.',
  },
  {
    title: '8. Contact',
    body: 'For questions regarding these Terms of Service or account access, contact the NST Events team at syndicate.ix.nst@gmail.com.',
  },
];

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-[#F7F5EE] text-[#0F172A] px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 flex items-center justify-between gap-4 border-b border-[#0F172A]/15 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#0F172A]/60">
              NST Events · ADYPU Pune
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">Terms of Service</h1>
            <p className="mt-1 font-mono text-xs text-[#0F172A]/60">
              Effective Date: December 23, 2026
            </p>
          </div>
          <Link
            href="/"
            className="shrink-0 rounded border border-[#0F172A] bg-white px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A] transition hover:bg-[#0F172A] hover:text-white"
          >
            ← Back Home
          </Link>
        </div>

        <article className="space-y-8 rounded-lg border border-[#0F172A]/15 bg-white p-8 shadow-sm">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold tracking-tight text-[#0F172A]">
                {section.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/80">
                {section.body}
              </p>
            </section>
          ))}
        </article>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#0F172A]/60">
          <span>© 2026 NST Events · Syndicate IX</span>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="underline hover:text-[#0F172A]">
              Privacy Policy
            </Link>
            <a href="mailto:syndicate.ix.nst@gmail.com" className="underline hover:text-[#0F172A]">
              syndicate.ix.nst@gmail.com
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
