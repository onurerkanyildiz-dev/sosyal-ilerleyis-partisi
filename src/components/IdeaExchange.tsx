"use client";

import { FormEvent, useMemo, useState } from "react";
import { KurulusNotice } from "@/components/KurulusNotice";
import { eksikler } from "@/lib/content";

type Idea = {
  id: string;
  title: string;
  eksik: string;
  body: string;
  anonymous: boolean;
  votes: number;
  voted: boolean;
};

const seed: Idea[] = [
  {
    id: "1",
    title: "İlçe bazlı Üret Türkiye talep panosu",
    eksik: "genc-issizlik",
    body: "Her ilçede açık talep haritası: hangi hatta kaç kontenjan, hangi ürünün alıcısı hazır.",
    anonymous: false,
    votes: 42,
    voted: false,
  },
  {
    id: "2",
    title: "Makam aracı tasarrufunu canlı gösterge yapın",
    eksik: "siyasetci-maaslari",
    body: "Tasarruf tutarı her ay Üret Türkiye fonuna aktarılsın ve sitede güncellensin.",
    anonymous: true,
    votes: 37,
    voted: false,
  },
  {
    id: "3",
    title: "Üretici-market makas endeksi mobil kart",
    eksik: "gida-fiyatlari",
    body: "Haftalık makas endeksi WhatsApp ve Instagram story formatında paylaşılsın.",
    anonymous: false,
    votes: 29,
    voted: false,
  },
];

export function IdeaExchange() {
  const [ideas, setIdeas] = useState(seed);
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  const sorted = useMemo(
    () => [...ideas].sort((a, b) => b.votes - a.votes),
    [ideas],
  );
  const top = sorted.slice(0, 3);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setStatus("idle");
    const data = new FormData(e.currentTarget);
    const title = String(data.get("baslik") || "").trim();
    const body = String(data.get("metin") || "").trim();
    const eksik = String(data.get("eksik") || "");
    const anonymous = data.get("anonim") === "anonim";

    if (!title || title.length > 80) {
      setError("Başlık zorunlu ve en fazla 80 karakter olmalı.");
      setStatus("error");
      return;
    }
    if (!body || body.length > 1000) {
      setError("Öneri metni zorunlu ve en fazla 1.000 karakter olmalı.");
      setStatus("error");
      return;
    }

    setIdeas((prev) => [
      {
        id: String(Date.now()),
        title,
        eksik,
        body,
        anonymous,
        votes: 1,
        voted: true,
      },
      ...prev,
    ]);
    setStatus("ok");
    e.currentTarget.reset();
  }

  return (
    <div className="space-y-8">
      <KurulusNotice />

      <section className="rounded-card border border-ink/10 bg-ink p-5 text-cream sm:p-6">
        <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">
          Bu çeyrek öne çıkanlar
        </h3>
        <ul className="mt-4 space-y-3">
          {top.map((idea, index) => (
            <li key={idea.id} className="text-sm leading-relaxed">
              <span className="font-bold text-coral">{index + 1}.</span>{" "}
              {idea.title}
              <span className="text-cream/60"> · {idea.votes} destek</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-cream/60">
          Yönetim cevapları kuruluş sonrası yayımlanacak.
        </p>
      </section>

      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <label className="block text-sm font-medium text-ink">
          Öneri başlığı (en fazla 80 karakter)
          <input
            name="baslik"
            maxLength={80}
            required
            className="mt-2 w-full rounded-card border border-ink/15 bg-white px-4 py-3 outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
          />
        </label>
        <label className="block text-sm font-medium text-ink">
          Hangi eksikle ilgili?
          <select
            name="eksik"
            className="mt-2 w-full rounded-card border border-ink/15 bg-white px-4 py-3 outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
            defaultValue="diger"
          >
            {eksikler.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.no}. {item.baslik}
              </option>
            ))}
            <option value="diger">Diğer</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-ink">
          Öneri metni (en fazla 1.000 karakter)
          <textarea
            name="metin"
            maxLength={1000}
            rows={5}
            required
            className="mt-2 w-full rounded-card border border-ink/15 bg-white px-4 py-3 outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
          />
        </label>
        <fieldset className="text-sm text-ink">
          <legend className="font-medium">Yayımlama tercihi</legend>
          <div className="mt-2 flex flex-wrap gap-4">
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="anonim" value="isim" defaultChecked className="accent-coral" />
              İsimle
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="anonim" value="anonim" className="accent-coral" />
              Anonim
            </label>
          </div>
        </fieldset>
        {error && (
          <p role="alert" className="text-sm font-medium text-coral">
            {error}
          </p>
        )}
        {status === "ok" && (
          <p role="status" className="text-sm font-medium text-info">
            Önerin listeye eklendi (demo — kalıcı saklama yok).
          </p>
        )}
        <button type="submit" className="btn-primary">
          Fikir gönder
        </button>
      </form>

      <section>
        <h3 className="text-lg font-bold text-ink">Öneri listesi</h3>
        <ul className="mt-4 space-y-3">
          {sorted.map((idea) => (
            <li
              key={idea.id}
              className="rounded-card border border-ink/10 bg-white/80 p-4 shadow-soft"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="font-bold text-ink">{idea.title}</h4>
                  <p className="mt-1 text-xs text-muted">
                    {idea.anonymous ? "Anonim" : "İsimli"} ·{" "}
                    {eksikler.find((x) => x.slug === idea.eksik)?.baslik ||
                      "Diğer"}
                  </p>
                  <p className="mt-2 text-sm text-muted">{idea.body}</p>
                </div>
                <button
                  type="button"
                  className="btn-secondary px-3 py-2 text-xs"
                  disabled={idea.voted}
                  onClick={() =>
                    setIdeas((prev) =>
                      prev.map((item) =>
                        item.id === idea.id && !item.voted
                          ? { ...item, votes: item.votes + 1, voted: true }
                          : item,
                      ),
                    )
                  }
                >
                  {idea.voted ? "Destekledin" : "Destekliyorum"} · {idea.votes}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
