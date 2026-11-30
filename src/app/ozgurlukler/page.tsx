import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Özgürlükler",
};

const blocks = [
  {
    title: "Hayat",
    items: [
      "Gençlik konutu",
      "Cezasız eğitime dönüş",
      "Tek ekrandan şirket, kooperatif, kira",
    ],
  },
  {
    title: "Seyahat",
    items: [
      "Gençlik Keşif Kartı (26 yaş altına trende ve kamu ulaşımında indirimli ya da ücretsiz seyahat)",
      "Anadolu Değişim Programı (yurt içi Erasmus)",
      "Öğrenci ve genç girişimciye vize diplomasisi",
    ],
  },
  {
    title: "Fikir",
    items: [
      "Eleştiriye ceza değil, argümanla cevap",
      "Kampüste özgür tartışma ve münazara",
      "Ücretsiz açık kamu verisi",
    ],
  },
];

export default function OzgurluklerPage() {
  return (
    <>
      <PageHero
        eyebrow="Nasıl yöneteceğiz"
        title="Hayat, seyahat, fikir"
        lead="Gençlerin nasıl yaşayacağına, nereye gideceğine ve ne düşüneceğine devlet karar vermez."
      />
      <section className="container-site grid gap-4 py-14 sm:py-16 md:grid-cols-3">
        {blocks.map((block) => (
          <article
            key={block.title}
            className="rounded-card border border-ink/10 bg-white/80 p-6 shadow-soft"
          >
            <h2 className="text-xl font-extrabold text-coral">{block.title}</h2>
            <ul className="mt-4 space-y-3">
              {block.items.map((item) => (
                <li key={item} className="text-sm leading-relaxed text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <section className="container-site pb-16">
        <p className="rounded-card border border-info/20 bg-info/5 px-4 py-3 text-sm text-info">
          Avukat notu: Bu sayfanın ifadeleri yayından önce hukuki incelemeden
          geçmelidir.
        </p>
      </section>
    </>
  );
}
