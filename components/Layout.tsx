 "use client";

import Link from "next/link";
import { ReactNode } from "react";
import { InteractiveCursor } from "./InteractiveCursor";
import { HeaderBar } from "./HeaderBar";

type LayoutProps = {
  children: ReactNode;
  contactEmail?: string;
};

export function Layout({ children, contactEmail }: LayoutProps) {
  return (
    <div className="relative min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="glow-spot top-[-120px] left-[-40px]"></div>
      <div className="glow-spot right-[-120px] top-[240px]"></div>
      <InteractiveCursor />
      <HeaderBar contactEmail={contactEmail} />
      <main className="mx-auto max-w-6xl px-6 pb-12 pt-10">{children}</main>
      <footer className="border-t border-white/5 bg-[#0a0a0a]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Landing One. Всё готово к продаже.</div>
          <div className="flex gap-4">
            <Link href="#hero">Hero</Link>
            <Link href="#gallery">Галерея</Link>
            <Link href="#contacts">Связаться</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
