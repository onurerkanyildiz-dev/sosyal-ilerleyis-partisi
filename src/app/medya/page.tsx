import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Medya",
};

export default function MedyaPage() {
  return (
    <>
      <PageHero
        eyebrow="Medya"
        title="İçerik arşivi ve basın kiti"
        lead="Kuruluş sonrası basın bültenleri, görseller ve marka kiti burada yayımlanacak."
      />
      <section className="container-site grid gap-4 py-14 sm:py-16 md:grid-cols-2">
        <article className="rounded-card border border-ink/10 bg-white/80 p-6 shadow-soft">
          <h2 className="text-lg font-bold text-ink">İçerik arşivi</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Yazılar, kısa videolar ve veri kartları yakında. Şimdilik sunum
            dosyası ve site metinleri kaynak olarak kullanılabilir.
          </p>
        </article>
        <article className="rounded-card border border-ink/10 bg-white/80 p-6 shadow-soft">
          <h2 className="text-lg font-bold text-ink">Basın kiti</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>Logo ve renk paleti — yakında</li>
            <li>Slogan: Para değil, yetenek.</li>
            <li>İletişim: basın@ — kuruluş sonrası</li>
          </ul>
        </article>
      </section>
    </>
  );
}
