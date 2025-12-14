"use client";

import { FormEvent, useState } from "react";
import { MagneticButton } from "./MagneticButton";

type ContactFormProps = {
  targetEmail: string;
  title: string;
  description: string;
};

export function ContactForm({ targetEmail, title, description }: ContactFormProps) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Contact submit", form);
    setSent(true);
  };

  return (
    <section id="contacts" className="section-shell">
      <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">Контакты</p>
          <h2 className="h2 text-[var(--foreground)]">{title}</h2>
          <p className="p1 text-[var(--muted)]">{description}</p>
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[var(--muted)]">
            Ответим с почты <a className="text-[var(--accent)]" href={`mailto:${targetEmail}`}>{targetEmail}</a>
          </div>
        </div>
        <form
          onSubmit={handleSubmit}
          className="card-surface grid gap-4"
        >
          <div className="grid gap-2">
            <label className="text-sm text-white/70">Имя</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white outline-none focus:border-[var(--accent)]"
              placeholder="Как к вам обращаться?"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-sm text-white/70">Почта</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white outline-none focus:border-[var(--accent)]"
              placeholder="name@email.com"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-sm text-white/70">Сообщение</label>
            <textarea
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="min-h-[120px] w-full rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 text-white outline-none focus:border-[var(--accent)]"
              placeholder="Опишите задачу"
            />
          </div>
          <MagneticButton className="w-full justify-center" >
            Отправить
          </MagneticButton>
          {sent && (
            <div className="text-sm text-[var(--accent)]">
              Данные зафиксированы в консоли — письмо уйдёт на {targetEmail}.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
