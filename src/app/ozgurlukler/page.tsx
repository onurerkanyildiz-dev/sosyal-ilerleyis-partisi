import type { Metadata } from "next";
import { Callout } from "@/components/Callout";
import { ExplainFlow } from "@/components/ExplainFlow";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { FreedomMark } from "@/components/illustrations/BrandMarks";

export const metadata: Metadata = {
  title: "Özgürlükler",
};

const blocks = [
  {
    title: "Hayat",
    why: "Bağımsız yaşamak ve iş kurmak gecikmesin.",
    items: [
      "Kirası gelire bağlı Gençlik Konutu",
      "Okula ara veren gence cezasız geri dönüş",
      "Şirket, kooperatif ve kira işlemleri tek ekranda, tek günde",
    ],
  },
  {
    title: "Seyahat",
    why: "Anadolu’yu ve dünyayı tanımak bir ayrıcalık olmasın.",
    items: [
      "Gençlik Keşif Kartı: 26 yaş altına trende ve kamu ulaşımında indirimli ya da ücretsiz seyahat",
      "Anadolu Değişim Programı: yurt içi Erasmus",
      "Öğrenci ve genç girişimciye vize kolaylığı diplomasisi",
    ],
  },
  {
    title: "Fikir",
    why: "Eleştiri cezalandırılmazsa yenilik doğar.",
    items: [
      "Eleştiriye ceza değil, argümanla cevap",
      "Kampüslerde özgür tartışma ve münazara",
      "Ücretsiz ve herkese açık kamu verisi",
    ],
  },
];

export default function OzgurluklerPage() {
  return (
    <>
      <PageHero
        eyebrow="Üç serbestlik"
        title="Hayatına, yoluna, fikrine devlet karışmaz"
        lead="Özgürlük, gençlerin nasıl yaşayacağına, nereye gideceğine ve ne düşüneceğine devletin karar vermemesidir. Üretim programı özgürlük olmadan tamamlanmaz."
      />

      <ExplainFlow
        title="Özgürlük neden programın parçası?"
        steps={[
          {
            label: "Sorun",
            title: "Daralan hayat",
            text: "Konut, ulaşım ve ifade alanları daralınca genç üretimden de kopar.",
          },
          {
            label: "Neden önemli",
            title: "Özgürlük = kapasite",
            text: "Hareket edebilen, konuşabilen, barınabilen genç üretici ve yönetici olur.",
          },
          {
            label: "Çözüm",
            title: "Üç serbestlik",
            text: "Hayat, seyahat, fikir — somut araçlarla: konut, keşif kartı, açık veri.",
          },
          {
            label: "Sonuç",
            title: "Ölçülebilir erişim",
            text: "Keşif Kartı kullanımı, tek-gün işlem oranı, açık veri setleri yayımlanır.",
          },
        ]}
      />

      <section className="container-site grid items-center gap-8 py-8 lg:grid-cols-2">
        <Reveal>
          <FreedomMark className="w-full" />
        </Reveal>
        <Callout tone="coral" title="Net sınır">
          Kimsenin inancına karışmayız. Ama hiçbir yapı, gençlerin hayatına,
          yoluna veya fikrine vesayet kuramaz. Tek bağlılık: Anayasa, hukuk ve
          liyakat.
        </Callout>
      </section>

      <section className="container-site grid gap-4 py-10 md:grid-cols-3">
        {blocks.map((block, index) => (
          <Reveal key={block.title} delay={index * 70}>
            <article className="card-surface h-full p-6">
              <h2 className="text-xl font-extrabold text-coral">{block.title}</h2>
              <p className="mt-2 text-sm font-medium text-ink">{block.why}</p>
              <ul className="mt-4 space-y-3">
                {block.items.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="container-site pb-16">
        <Callout tone="info" title="Avukat notu">
          Bu sayfanın ifadeleri yayından önce hukuki incelemeden geçmelidir.
        </Callout>
      </section>
    </>
  );
}
