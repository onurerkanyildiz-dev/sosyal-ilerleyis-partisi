import type { Metadata } from "next";
import Link from "next/link";
import { LineGrid } from "@/components/LineGrid";
import { PageHero } from "@/components/PageHero";
import { StepChain } from "@/components/StepChain";
import { StoryCard } from "@/components/StoryCard";

export const metadata: Metadata = {
  title: "Üret Türkiye",
};

const rules = [
  {
    title: "Talep haritası",
    text: "Kontenjan ildeki pazara göre açılır.",
  },
  {
    title: "Başarısızlık hakkı",
    text: "Ceza ya da borç yok.",
  },
  {
    title: "Açık karne",
    text: "İl il sonuçlar her çeyrek yayımlanır.",
  },
];

export default function UretTurkiyePage() {
  return (
    <>
      <PageHero
        eyebrow="Program"
        title="Fikrin var mı? Gerisini devlet yürür."
        lead="Üret Türkiye, fikri olan bir genç ile ihracatçı bir üretici arasındaki yolun tamamını devletin ücretsiz yürümesidir. Bu bir program vaadidir. Partimiz iktidara geldiğinde uygulanacaktır."
      />

      <section className="container-site py-14 sm:py-16">
        <h2 className="section-title">Yedi adım</h2>
        <div className="mt-8">
          <StepChain />
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white/40 py-14 sm:py-16">
        <div className="container-site">
          <h2 className="section-title">Kurallar</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {rules.map((rule) => (
              <article
                key={rule.title}
                className="rounded-card border border-ink/10 bg-white p-5 shadow-soft"
              >
                <h3 className="text-lg font-bold text-ink">{rule.title}</h3>
                <p className="mt-2 text-sm text-muted">{rule.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-14 sm:py-16">
        <h2 className="section-title">Hikayeler</h2>
        <p className="section-lead">
          Temsili örnekler. Gerçekleriyle değiştirilecek.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <StoryCard
            title="Elif, 23, Aydın — sera"
            text="6 haftalık kamptan sonra 1 dönüm hazine arazisinde anahtar teslim sera. İlk hasatta ortak markayla Avrupa'ya satış."
          />
          <StoryCard
            title="Mert, 21, Erzurum — oyun stüdyosu"
            text="Yurt dışına gitmek yerine ücretsiz ofis ve yayıncı eşleştirmesiyle 3 kişilik stüdyo."
          />
          <StoryCard
            title="Zeynep ve 6 arkadaşı, Konya — güneş kooperatifi"
            text="Okul ve spor salonu çatılarına panel. Elektrik mahalleye uygun fiyatla."
          />
        </div>
      </section>

      <section className="container-site pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="section-title">On üretim hattı</h2>
            <p className="section-lead">Her hat bir eksike dokunur.</p>
          </div>
          <Link href="/katil" className="btn-secondary">
            İlgi göster
          </Link>
        </div>
        <div className="mt-8">
          <LineGrid />
        </div>
      </section>
    </>
  );
}
