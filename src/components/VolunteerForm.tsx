"use client";

import { FormEvent, useState } from "react";
import { KurulusNotice } from "@/components/KurulusNotice";

const interests = [
  "Dijital içerik",
  "Saha",
  "Hukuk",
  "Ekonomi",
  "Tasarım",
  "Etkinlik",
  "Üretim hatları",
];

export function VolunteerForm() {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("idle");
    setError("");

    const data = new FormData(e.currentTarget);
    const age = Number(data.get("yas"));
    const kvkk = data.get("kvkk") === "on";
    const riza = data.get("riza") === "on";
    const name = String(data.get("ad") || "").trim();
    const email = String(data.get("email") || "").trim();

    if (!name || !email) {
      setError("Ad soyad ve e-posta zorunludur.");
      setStatus("error");
      return;
    }
    if (!Number.isFinite(age) || age < 18) {
      setError("18 yaş altı kabul edilmez. 18 yaşına girdiğinde aramıza katılabilirsin.");
      setStatus("error");
      return;
    }
    if (!kvkk || !riza) {
      setError("KVKK aydınlatma ve açık rıza kutularını işaretlemen gerekir.");
      setStatus("error");
      return;
    }

    setStatus("ok");
    e.currentTarget.reset();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <KurulusNotice />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Ad soyad" name="ad" required />
        <Field label="E-posta" name="email" type="email" required />
        <Field label="Telefon (isteğe bağlı)" name="telefon" type="tel" />
        <Field label="Yaş" name="yas" type="number" min={18} required />
        <Field label="İl" name="il" required />
        <Field label="İlçe" name="ilce" required />
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-ink">İlgi alanları</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {interests.map((item) => (
            <label
              key={item}
              className="inline-flex cursor-pointer items-center gap-2 rounded-card border border-ink/10 bg-white px-3 py-2 text-sm text-text"
            >
              <input type="checkbox" name="ilgi" value={item} className="accent-coral" />
              {item}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block text-sm font-medium text-ink">
        Haftada ne kadar zaman ayırabilirsin?
        <select
          name="zaman"
          className="mt-2 w-full rounded-card border border-ink/15 bg-white px-4 py-3 text-base outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
          defaultValue="2-4"
        >
          <option value="1-2">1–2 saat</option>
          <option value="2-4">2–4 saat</option>
          <option value="4-8">4–8 saat</option>
          <option value="8+">8+ saat</option>
        </select>
      </label>

      <label className="flex items-start gap-3 text-sm text-text">
        <input
          type="checkbox"
          name="kvkk"
          className="mt-1 accent-coral"
          defaultChecked={false}
        />
        <span>
          <a href="/kvkk" className="underline underline-offset-2">
            KVKK aydınlatma metnini
          </a>{" "}
          okudum.
        </span>
      </label>

      <label className="flex items-start gap-3 text-sm text-text">
        <input
          type="checkbox"
          name="riza"
          className="mt-1 accent-coral"
          defaultChecked={false}
        />
        <span>
          Siyasi görüş içeren verilerimin işlenmesine açık rıza veriyorum.
        </span>
      </label>

      {error && (
        <p role="alert" className="text-sm font-medium text-coral">
          {error}
        </p>
      )}
      {status === "ok" && (
        <p role="status" className="text-sm font-medium text-info">
          Teşekkürler. Kuruluş sonrası bilgilendirme listesine kaydın alınacak
          (demo — veri saklanmadı).
        </p>
      )}

      <button type="submit" className="btn-primary">
        Gönüllü başvurusunu gönder
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  min,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  min?: number;
}) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        min={min}
        className="mt-2 w-full rounded-card border border-ink/15 bg-white px-4 py-3 text-base outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
      />
    </label>
  );
}
