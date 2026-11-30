"use client";

import { FormEvent, useState } from "react";
import { KurulusNotice } from "@/components/KurulusNotice";

export function LineInterestForm({ hatAd }: { hatAd: string }) {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setStatus("idle");
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "").trim();
    const age = Number(data.get("yas"));
    if (!email) {
      setError("E-posta zorunludur.");
      setStatus("error");
      return;
    }
    if (!Number.isFinite(age) || age < 18) {
      setError("18 yaş altı kabul edilmez.");
      setStatus("error");
      return;
    }
    setStatus("ok");
    e.currentTarget.reset();
  }

  return (
    <section className="mt-10 rounded-card border border-ink/10 bg-white/80 p-6 shadow-soft sm:p-8">
      <h2 className="text-xl font-extrabold text-ink">
        Bu hatta üretmek istiyorum
      </h2>
      <p className="mt-2 text-sm text-muted">
        {hatAd} için ilgi kaydı. Bu bir başvuru değildir. Kuruluş sonrası
        bilgilendirme listesine kayıttır.
      </p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
        <KurulusNotice />
        <label className="block text-sm font-medium text-ink">
          Ad soyad
          <input
            name="ad"
            required
            className="mt-2 w-full rounded-card border border-ink/15 bg-white px-4 py-3 outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
          />
        </label>
        <label className="block text-sm font-medium text-ink">
          E-posta
          <input
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-card border border-ink/15 bg-white px-4 py-3 outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
          />
        </label>
        <label className="block text-sm font-medium text-ink">
          Yaş
          <input
            name="yas"
            type="number"
            min={18}
            required
            className="mt-2 w-full rounded-card border border-ink/15 bg-white px-4 py-3 outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
          />
        </label>
        <label className="block text-sm font-medium text-ink">
          İl
          <input
            name="il"
            required
            className="mt-2 w-full rounded-card border border-ink/15 bg-white px-4 py-3 outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
          />
        </label>
        {error && (
          <p role="alert" className="text-sm font-medium text-coral">
            {error}
          </p>
        )}
        {status === "ok" && (
          <p role="status" className="text-sm font-medium text-info">
            İlgin kaydedildi (demo — veri saklanmadı).
          </p>
        )}
        <button type="submit" className="btn-primary">
          Bilgilendirme listesine yazıl
        </button>
      </form>
    </section>
  );
}
