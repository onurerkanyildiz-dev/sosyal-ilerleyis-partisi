"use client";

import { FormEvent, useState } from "react";
import { KurulusNotice } from "@/components/KurulusNotice";

const criteria = [
  ["Alan bilgisi", "%30"],
  ["Ölçülebilir 100 gün planı", "%25"],
  ["İletişim ve sade dil", "%15"],
  ["Takım çalışması", "%15"],
  ["Liyakat ve etik taahhüt", "%15"],
];

const ministries = [
  "Eğitim",
  "Çalışma ve sosyal güvenlik",
  "Tarım ve orman",
  "Enerji",
  "Sanayi ve teknoloji",
  "Kültür ve turizm",
  "Çevre ve şehircilik",
  "Gençlik ve spor",
];

export function ShadowCabinetForm() {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setStatus("idle");
    const data = new FormData(e.currentTarget);
    const plan = String(data.get("plan") || "").trim();
    const age = Number(data.get("yas"));

    if (!Number.isFinite(age) || age < 18 || age >= 30) {
      setError("Gölge kabine başvurusu 18–29 yaş arası içindir.");
      setStatus("error");
      return;
    }
    if (!plan || plan.length > 2000) {
      setError("100 gün planı zorunlu ve en fazla 2.000 karakter olmalı.");
      setStatus("error");
      return;
    }
    if (data.get("kvkk") !== "on" || data.get("riza") !== "on") {
      setError("KVKK ve açık rıza onayları zorunludur.");
      setStatus("error");
      return;
    }

    setStatus("ok");
    e.currentTarget.reset();
  }

  return (
    <div className="space-y-6">
      <KurulusNotice />

      <div className="overflow-hidden rounded-card border border-ink/10 bg-white shadow-soft">
        <div className="border-b border-ink/10 bg-ink px-4 py-3 text-sm font-semibold text-cream">
          Açık değerlendirme kriterleri
        </div>
        <ul className="divide-y divide-ink/5">
          {criteria.map(([label, weight]) => (
            <li
              key={label}
              className="flex items-center justify-between px-4 py-3 text-sm"
            >
              <span className="text-text">{label}</span>
              <span className="font-semibold text-coral">{weight}</span>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={onSubmit} className="space-y-4" noValidate>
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
            max={29}
            required
            className="mt-2 w-full rounded-card border border-ink/15 bg-white px-4 py-3 outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
          />
        </label>
        <label className="block text-sm font-medium text-ink">
          Bakanlık alanı
          <select
            name="bakanlik"
            className="mt-2 w-full rounded-card border border-ink/15 bg-white px-4 py-3 outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
            defaultValue={ministries[0]}
          >
            {ministries.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-ink">
          Özgeçmiş (PDF veya DOCX — demo, yüklenmez)
          <input
            name="cv"
            type="file"
            accept=".pdf,.doc,.docx"
            className="mt-2 block w-full text-sm text-muted file:mr-3 file:rounded-card file:border-0 file:bg-ink file:px-3 file:py-2 file:text-sm file:font-semibold file:text-cream"
          />
        </label>
        <label className="block text-sm font-medium text-ink">
          Bu alanda ilk 100 günde ne yapardın? (en fazla 2.000 karakter)
          <textarea
            name="plan"
            maxLength={2000}
            rows={6}
            required
            className="mt-2 w-full rounded-card border border-ink/15 bg-white px-4 py-3 outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
          />
        </label>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="kvkk" className="mt-1 accent-coral" defaultChecked={false} />
          <span>
            <a href="/kvkk" className="underline underline-offset-2">
              KVKK aydınlatma metnini
            </a>{" "}
            okudum.
          </span>
        </label>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="riza" className="mt-1 accent-coral" defaultChecked={false} />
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
            Başvurun alındı (demo — dosya ve kişisel veri saklanmadı).
          </p>
        )}
        <button type="submit" className="btn-primary">
          Gölge kabine başvurusu gönder
        </button>
      </form>
    </div>
  );
}
