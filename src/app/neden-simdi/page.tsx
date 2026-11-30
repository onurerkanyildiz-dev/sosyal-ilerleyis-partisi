import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { StatStrip } from "@/components/StatStrip";

export const metadata: Metadata = {
  title: "Neden şimdi",
  description: "Dört rakam, tek sorun. Her dört gençten biri ne okulda ne işte.",
};

export default function NedenSimdiPage() {
  return (
    <>
      <PageHero
        eyebrow="Veriler ve kaynaklar"
        title="Neden şimdi?"
        lead="Gençler üretime katılamıyor; dolaylı vergi yükü ağır; nitelikli gençler ülkeyi terk ediyor."
      />
      <StatStrip />
      <section className="container-site pb-16">
        <div className="card-surface p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-ink">Ne yapıyoruz?</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            Üret Türkiye ile fikri olan genci üretici yapıyoruz. Liyakat ile
            torpili değil kabiliyeti öne çıkarıyoruz. Özgürlükleri genişleten,
            sakin ve ölçülebilir bir siyaset dili kuruyoruz.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/eksikler" className="btn-primary">
              Eksikleri incele
            </Link>
            <Link href="/uret-turkiye" className="btn-secondary">
              Üret Türkiye
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
