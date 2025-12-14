"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MagneticButton } from "./MagneticButton";

type Offer = { title: string; description: string; deadline: string };

function formatRemaining(target: Date) {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return "00:00:00";
  const hours = Math.floor(diff / 1000 / 60 / 60);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return [hours, minutes, seconds].map((n) => String(n).padStart(2, "0")).join(":");
}

export function OfferTimer({ offer }: { offer: Offer }) {
  const [time, setTime] = useState("--:--:--");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const target = new Date(offer.deadline);
    const tick = () => setTime(formatRemaining(target));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [offer.deadline]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-panel rounded-3xl p-6"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">Спецпредложение</p>
          <h3 className="h2 text-[var(--foreground)]">{offer.title}</h3>
          <p className="p1 text-[var(--muted)]">{offer.description}</p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <div className="rounded-2xl border border-[var(--panel-border)] bg-[var(--panel-bg)] px-4 py-3 text-lg text-[var(--accent)] font-mono tabular-nums text-center min-w-[200px]">
            До конца оффера:{" "}
            <span className="inline-block min-w-[110px] text-center">
              {mounted ? time : "--:--:--"}
            </span>
          </div>
          <MagneticButton href="#contacts" className="px-5 py-3 self-start">
            Забронировать слот
          </MagneticButton>
        </div>
      </div>
    </motion.div>
  );
}
