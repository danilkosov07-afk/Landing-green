 "use client";

import Image from "next/image";
import { useState } from "react";

type GalleryItem = { src: string; category?: string };
type GalleryProps = {
  images: GalleryItem[];
};

export function Gallery({ images }: GalleryProps) {
  const categories = Array.from(new Set(images.map((i) => i.category).filter(Boolean)));
  const [active, setActive] = useState<string | null>(null);
  const filtered = active ? images.filter((i) => i.category === active) : images;

  return (
    <section id="gallery" className="section-shell">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">Портфолио</p>
          <h2 className="h2 text-[var(--foreground)]">Реальные макеты и блоки</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActive(null)}
            className={`rounded-full px-3 py-1 text-sm ${active === null ? "button-primary text-black" : "border border-white/10 text-white/70"}`}
          >
            Все
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat || null)}
              className={`rounded-full px-3 py-1 text-sm ${
                active === cat ? "button-primary text-black" : "border border-white/10 text-[var(--muted)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <div
            key={`${item.src}-${idx}`}
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0c] shadow-xl"
          >
            <Image
              src={item.src}
              alt={`Галерея ${idx + 1}`}
              width={480}
              height={320}
              loading="lazy"
              className="h-full w-full object-cover will-change-transform"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
