"use client";

import { motion, useMotionValue, useTransform, animate, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";

type Stat = { label: string; value: number; suffix?: string };

function Counter({ value, suffix }: { value: number; suffix?: string }) {
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useMotionValueEvent(count, "change", (latest) => {
    setDisplay(Math.round(latest * 10) / 10);
  });

  useEffect(() => {
    const controls = animate(count, value, { duration: 1.4, ease: "easeOut" });
    return controls.stop;
  }, [count, value]);

  return (
    <span className="text-3xl font-semibold text-[var(--foreground)]">
      {display.toLocaleString("ru-RU")}
      {suffix}
    </span>
  );
}

export function Stats({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid gap-4 rounded-2xl border border-[var(--panel-border)] bg-[var(--panel-bg)] p-5 backdrop-blur sm:grid-cols-3">
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-1"
        >
          <Counter value={stat.value} suffix={stat.suffix} />
          <span className="text-sm text-[var(--muted)]">{stat.label}</span>
        </motion.div>
      ))}
    </div>
  );
}
