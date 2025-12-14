"use client";

import { useEffect, useState } from "react";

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

const defaultData: SiteData = {
  hero: { title: "", subtitle: "", cta: "", image: "" },
  stats: [],
  offer: { title: "", description: "", deadline: new Date().toISOString() },
  testimonials: [],
  benefits: [],
  features: [],
  gallery: [],
  contact: { title: "", description: "", email: "" },
};

export default function AdminPage() {
  const [data, setData] = useState<SiteData>(defaultData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/update", { cache: "no-store" });
        if (!res.ok) {
          throw new Error("Не удалось загрузить JSON");
        }
        const json = (await res.json()) as SiteData;
        setData(json);
      } catch (error) {
        console.error(error);
        setMessage("Не удалось загрузить данные");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const updateHero = (field: keyof SiteData["hero"], value: string) => {
    setData((prev) => ({ ...prev, hero: { ...prev.hero, [field]: value } }));
  };

  const updateContact = (field: keyof SiteData["contact"], value: string) => {
    setData((prev) => ({ ...prev, contact: { ...prev.contact, [field]: value } }));
  };

  const updateBenefit = (index: number, field: keyof SiteData["benefits"][number], value: string) => {
    setData((prev) => ({
      ...prev,
      benefits: prev.benefits.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const updateFeature = (index: number, field: keyof SiteData["features"][number], value: string) => {
    setData((prev) => ({
      ...prev,
      features: prev.features.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const updateGallery = (index: number, field: keyof SiteData["gallery"][number], value: string) => {
    setData((prev) => ({
      ...prev,
      gallery: prev.gallery.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setMessage(null);
      const res = await fetch("/api/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        throw new Error(await res.text());
      }
      setMessage("Сохранено в data/site.json");
    } catch (error) {
      console.error(error);
      setMessage("Ошибка при сохранении");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--background)] px-6 py-10 text-white">
        Загрузка данных...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-white/60">Админка</p>
            <h1 className="h1 text-white">Контент лендинга</h1>
          </div>
          <button
            onClick={handleSave}
            className="button-primary"
            disabled={saving}
          >
            {saving ? "Сохраняю..." : "Сохранить"}
          </button>
        </div>
        {message && <div className="text-[var(--accent)]">{message}</div>}

        <section className="card-surface space-y-4">
          <h2 className="h2">Hero</h2>
          <input
            className="w-full rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
            placeholder="Заголовок"
            value={data.hero.title}
            onChange={(e) => updateHero("title", e.target.value)}
          />
          <textarea
            className="w-full rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
            placeholder="Подзаголовок"
            value={data.hero.subtitle}
            onChange={(e) => updateHero("subtitle", e.target.value)}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <input
              className="w-full rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
              placeholder="CTA"
              value={data.hero.cta}
              onChange={(e) => updateHero("cta", e.target.value)}
            />
            <input
              className="w-full rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
              placeholder="Картинка"
              value={data.hero.image}
              onChange={(e) => updateHero("image", e.target.value)}
            />
          </div>
        </section>

        <section className="card-surface space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="h2">Статистика</h2>
            <button
              className="rounded-lg border border-white/10 px-3 py-2 text-sm text-white/80"
              onClick={() =>
                setData((prev) => ({
                  ...prev,
                  stats: [...prev.stats, { label: "Новый показатель", value: 0, suffix: "" }],
                }))
              }
            >
              + Добавить
            </button>
          </div>
          <div className="grid gap-3">
            {data.stats.map((item, idx) => (
              <div key={`${item.label}-${idx}`} className="grid gap-3 md:grid-cols-3">
                <input
                  className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                  placeholder="Название"
                  value={item.label}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      stats: prev.stats.map((s, i) => (i === idx ? { ...s, label: e.target.value } : s)),
                    }))
                  }
                />
                <input
                  type="number"
                  className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                  placeholder="Значение"
                  value={item.value}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      stats: prev.stats.map((s, i) => (i === idx ? { ...s, value: Number(e.target.value) } : s)),
                    }))
                  }
                />
                <input
                  className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                  placeholder="Суффикс"
                  value={item.suffix ?? ""}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      stats: prev.stats.map((s, i) => (i === idx ? { ...s, suffix: e.target.value } : s)),
                    }))
                  }
                />
              </div>
            ))}
          </div>
        </section>

        <section className="card-surface space-y-4">
          <h2 className="h2">Спецпредложение</h2>
          <input
            className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
            placeholder="Заголовок"
            value={data.offer.title}
            onChange={(e) => setData((prev) => ({ ...prev, offer: { ...prev.offer, title: e.target.value } }))}
          />
          <textarea
            className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
            placeholder="Описание"
            value={data.offer.description}
            onChange={(e) => setData((prev) => ({ ...prev, offer: { ...prev.offer, description: e.target.value } }))}
          />
          <label className="text-sm text-white/70">
            Дедлайн
            <input
              type="datetime-local"
              className="mt-1 w-full rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
              value={data.offer.deadline.slice(0, 16)}
              onChange={(e) => setData((prev) => ({ ...prev, offer: { ...prev.offer, deadline: e.target.value } }))}
            />
          </label>
        </section>

        <section className="card-surface space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="h2">Отзывы</h2>
            <button
              className="rounded-lg border border-white/10 px-3 py-2 text-sm text-white/80"
              onClick={() =>
                setData((prev) => ({
                  ...prev,
                  testimonials: [
                    ...prev.testimonials,
                    { name: "Имя", role: "Роль", quote: "Отзыв", avatar: "/images/benefit-budget.svg" },
                  ],
                }))
              }
            >
              + Добавить
            </button>
          </div>
          <div className="grid gap-4">
            {data.testimonials.map((item, index) => (
              <div key={`${item.name}-${index}`} className="grid gap-3 md:grid-cols-4">
                <input
                  className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                  placeholder="Имя"
                  value={item.name}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      testimonials: prev.testimonials.map((t, i) => (i === index ? { ...t, name: e.target.value } : t)),
                    }))
                  }
                />
                <input
                  className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                  placeholder="Роль"
                  value={item.role}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      testimonials: prev.testimonials.map((t, i) => (i === index ? { ...t, role: e.target.value } : t)),
                    }))
                  }
                />
                <input
                  className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                  placeholder="Аватар"
                  value={item.avatar}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      testimonials: prev.testimonials.map((t, i) =>
                        i === index ? { ...t, avatar: e.target.value } : t,
                      ),
                    }))
                  }
                />
                <input
                  className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                  placeholder="Цитата"
                  value={item.quote}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      testimonials: prev.testimonials.map((t, i) =>
                        i === index ? { ...t, quote: e.target.value } : t,
                      ),
                    }))
                  }
                />
              </div>
            ))}
          </div>
        </section>

        <section className="card-surface space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="h2">Преимущества</h2>
            <button
              className="rounded-lg border border-white/10 px-3 py-2 text-sm text-white/80"
              onClick={() =>
                setData((prev) => ({
                  ...prev,
                  benefits: [
                    ...prev.benefits,
                    { title: "Новый заголовок", description: "Описание", image: "/images/benefit-budget.svg" },
                  ],
                }))
              }
            >
              + Добавить
            </button>
          </div>
          <div className="grid gap-4">
            {data.benefits.map((item, index) => (
              <div key={`${item.title}-${index}`} className="grid gap-3 rounded-xl border border-white/10 p-4">
                <div className="grid gap-3 md:grid-cols-2">
                  <input
                    className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                    placeholder="Заголовок"
                    value={item.title}
                    onChange={(e) => updateBenefit(index, "title", e.target.value)}
                  />
                  <input
                    className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                    placeholder="Иконка"
                    value={item.image}
                    onChange={(e) => updateBenefit(index, "image", e.target.value)}
                  />
                </div>
                <textarea
                  className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                  placeholder="Текст"
                  value={item.description}
                  onChange={(e) => updateBenefit(index, "description", e.target.value)}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="card-surface space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="h2">Функционал</h2>
            <button
              className="rounded-lg border border-white/10 px-3 py-2 text-sm text-white/80"
              onClick={() =>
                setData((prev) => ({
                  ...prev,
                  features: [...prev.features, { title: "Новый блок", description: "Описание" }],
                }))
              }
            >
              + Добавить
            </button>
          </div>
          <div className="grid gap-4">
            {data.features.map((item, index) => (
              <div key={`${item.title}-${index}`} className="grid gap-3 md:grid-cols-2">
                <input
                  className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                  placeholder="Заголовок"
                  value={item.title}
                  onChange={(e) => updateFeature(index, "title", e.target.value)}
                />
                <input
                  className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                  placeholder="Текст"
                  value={item.description}
                  onChange={(e) => updateFeature(index, "description", e.target.value)}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="card-surface space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="h2">Галерея</h2>
            <button
              className="rounded-lg border border-white/10 px-3 py-2 text-sm text-white/80"
              onClick={() =>
                setData((prev) => ({
                  ...prev,
                  gallery: [...prev.gallery, { src: "/images/gallery-1.svg", category: "new" }],
                }))
              }
            >
              + Добавить
            </button>
          </div>
          <div className="grid gap-3">
            {data.gallery.map((item, index) => (
              <div key={`${item.src}-${index}`} className="grid gap-3 md:grid-cols-2">
                <input
                  className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                  placeholder="Путь к изображению"
                  value={item.src}
                  onChange={(e) => updateGallery(index, "src", e.target.value)}
                />
                <input
                  className="rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
                  placeholder="Категория"
                  value={item.category ?? ""}
                  onChange={(e) => updateGallery(index, "category", e.target.value)}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="card-surface space-y-4">
          <h2 className="h2">Контакты</h2>
          <input
            className="w-full rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
            placeholder="Заголовок"
            value={data.contact.title}
            onChange={(e) => updateContact("title", e.target.value)}
          />
          <textarea
            className="w-full rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
            placeholder="Описание"
            value={data.contact.description}
            onChange={(e) => updateContact("description", e.target.value)}
          />
          <input
            className="w-full rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white"
            placeholder="Email для связи"
            value={data.contact.email}
            onChange={(e) => updateContact("email", e.target.value)}
          />
        </section>
      </div>
    </div>
  );
}
