"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type HeaderBarProps = {
  contactEmail?: string;
};

export function HeaderBar({ contactEmail }: HeaderBarProps) {
  const [hidden, setHidden] = useState(false);
  const [last, setLast] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 120);
      setLast(y);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [last]);

  return (
    <div
      className={`sticky top-0 z-30 transition-transform duration-300 ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      <header className="backdrop-blur border-b border-white/10 bg-[rgba(255,255,255,0.06)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-[var(--accent)]" />
            <div>
              <div className="font-semibold leading-tight text-[var(--foreground)]">Landing One</div>
              <div className="text-sm text-[var(--muted)]">Готовые запуск-лендинги</div>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-[var(--muted)] md:flex">
            <Link href="#benefits">Преимущества</Link>
            <Link href="#features">Функционал</Link>
            <Link href="#gallery">Портфолио</Link>
            <Link href="#contacts">Контакты</Link>
          </nav>
          <div className="flex items-center gap-3">
            {contactEmail ? (
              <a
                href={`mailto:${contactEmail}`}
                className="button-primary text-sm px-4 py-2"
              >
                Написать
              </a>
            ) : (
              <div className="h-10" />
            )}
          </div>
        </div>
      </header>
    </div>
  );
}
