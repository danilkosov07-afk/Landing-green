"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

type Testimonial = { name: string; role: string; quote: string; avatar: string };

export function TestimonialsSlider({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 4000);
    return () => clearInterval(id);
  }, [items.length]);

  const current = items[index];

  return (
    <div className="glass-panel relative overflow-hidden rounded-3xl p-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.name}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <div className="h-16 w-16 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
            <Image
              src={current.avatar}
              alt={current.name}
              width={64}
              height={64}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="space-y-1">
            <p className="text-[var(--foreground)] text-lg">{current.name}</p>
            <p className="text-[var(--muted)] text-sm">{current.role}</p>
            <p className="p1 text-[var(--muted)]">“{current.quote}”</p>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="mt-4 flex gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 w-6 rounded-full ${i === index ? "bg-[var(--accent)]" : "bg-white/20"}`}
            aria-label={`Слайд ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
