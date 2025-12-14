import fs from "fs/promises";
import path from "path";
import { Card } from "@/components/Card";
import { ContactForm } from "@/components/ContactForm";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Stats } from "@/components/Stats";
import { OfferTimer } from "@/components/OfferTimer";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";

export const dynamic = "force-dynamic";

type SiteData = {
  hero: { title: string; subtitle: string; cta: string; image: string };
  stats: { label: string; value: number; suffix?: string }[];
  offer: { title: string; description: string; deadline: string };
  testimonials: { name: string; role: string; quote: string; avatar: string }[];
  benefits: { title: string; description: string; image: string }[];
  features: { title: string; description: string }[];
  gallery: { src: string; category?: string }[];
  contact: { title: string; description: string; email: string };
};

async function getSiteData(): Promise<SiteData> {
  const dataPath = path.join(process.cwd(), "data", "site.json");
  const content = await fs.readFile(dataPath, "utf-8");
  return JSON.parse(content) as SiteData;
}

export default async function Home() {
  const data = await getSiteData();

  return (
    <Layout contactEmail={data.contact.email}>
      <Hero
        title={data.hero.title}
        subtitle={data.hero.subtitle}
        cta={data.hero.cta}
        image={data.hero.image}
      />

      <AnimatedSection delay={0.05}>
        <Stats stats={data.stats} />
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <div className="mb-6 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-white/60">
              Преимущества
            </p>
            <h2 className="h2 text-white">Понятная экономика и запуск без риска</h2>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/60">
            3–4 карточки
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {data.benefits.map((item) => (
            <Card
              key={item.title}
              title={item.title}
              description={item.description}
              image={item.image}
            />
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-white/60">Функционал</p>
            <h2 className="h2 text-white">Инструменты для роста</h2>
          </div>
          <span className="text-sm text-white/50">3 блока</span>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {data.features.map((feature) => (
            <Card
              key={feature.title}
              title={feature.title}
              description={feature.description}
              compact
            />
          ))}
    </div>
      </AnimatedSection>

      <AnimatedSection delay={0.18}>
        <OfferTimer offer={data.offer} />
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <Gallery images={data.gallery} />
      </AnimatedSection>

      <AnimatedSection delay={0.25}>
        <ContactForm
          targetEmail={data.contact.email}
          title={data.contact.title}
          description={data.contact.description}
        />
      </AnimatedSection>

      <AnimatedSection delay={0.3}>
        <TestimonialsSlider items={data.testimonials} />
      </AnimatedSection>
    </Layout>
  );
}
