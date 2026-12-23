'use client';

import React, { useEffect, useState } from 'react';
import { FestNavbar } from './FestNavbar';
import { FestFooter } from './FestFooter';

/**
 * Shared persistent solid dark-navy navbar shell for inner editorial pages
 * (keeps the solid #040A1E bar + glowing lime-green REGISTER button).
 */
export function EventDetailShell({
  children,
  hasMobileBar = false,
}: {
  children: React.ReactNode;
  hasMobileBar?: boolean;
}) {
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <div
      className={`nst-pixel-theme min-h-screen w-full overflow-x-clip flex flex-col bg-[#F7F5EE] ${
        hasMobileBar ? 'pb-[calc(5.25rem+env(safe-area-inset-bottom,0px))] lg:pb-0' : ''
      }`}
    >
      <FestNavbar scrolled onNotice={setToast} />
      <main className="flex-1 pt-[72px] md:pt-[80px] lg:pt-[84px]">{children}</main>
      <FestFooter onNotice={setToast} />
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-5 z-[60] border border-[#B6FF33]/60 bg-[#081330]/96 px-5 py-3.5 text-xs font-medium text-[#F8FAFC] backdrop-blur-md shadow-[0_14px_36px_-12px_rgba(0,0,0,0.8)] ${
            hasMobileBar ? 'bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:bottom-5' : 'bottom-5'
          }`}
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
