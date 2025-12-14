 "use client";

import { Illustration } from "./Illustration";
import { MagneticButton } from "./MagneticButton";
import { AnimatedSection } from "./AnimatedSection";
import { TextReveal } from "./TextReveal";
import { motion } from "framer-motion";

type HeroProps = {
  title: string;
  subtitle: string;
  cta: string;
  image: string;
};

export function Hero({ title, subtitle, cta, image }: HeroProps) {
  return (
    <AnimatedSection>
      <div id="hero" className="grid items-center gap-10 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-6 glass-panel rounded-3xl p-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[var(--muted)] backdrop-blur">
            Запуск без лишних итераций
          </div>
          <TextReveal text={title} className="h1 text-[var(--foreground)]" />
          <motion.p
            className="p1 max-w-2xl text-[var(--muted)]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.45 }}
          >
            {subtitle}
          </motion.p>
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton href="#contacts">{cta}</MagneticButton>
            <div className="flex items-center gap-2 text-[var(--muted)] text-sm">
              <span className="inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              Всё готово к продаже
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-[var(--accent)] blur-3xl opacity-20" />
          <Illustration
            src={image}
            alt="Hero illustration"
            className="min-h-[320px]"
            priority
          />
        </div>
      </div>
    </AnimatedSection>
  );
}
