import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Şeffaflık",
};

export default function SeffaflikPage() {
  return (
    <>
      <PageHero
        eyebrow="Mali şeffaflık"
        title="Açık hesap"
        lead="Kuruluş sonrası aylık gelir-gider, bağış özeti ve harcama kalemleri burada yayımlanacak."
      />
      <section className="container-site py-14 sm:py-16">
        <div className="rounded-card border border-ink/10 bg-white/80 p-8 text-center shadow-soft sm:p-12">
          <p className="text-lg font-semibold text-ink sm:text-xl">
            Partimiz kurulduğunda gelir ve giderlerimiz her ay burada
            yayımlanacak.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            Bağış toplama sayfası yoktur. Kuruluş ve hukuki onay öncesi bağış
            alınmaz.
          </p>
        </div>
      </section>
    </>
  );
}
