import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "İlkeler",
};

const principles = [
  {
    title: "Vergiye değil, üretime dayalı ekonomi.",
    text: "Devlet gelirini artırmanın yolu vergi oranlarını yükseltmek değil, üretici sayısını artırmaktır.",
  },
  {
    title: "Önce liyakat.",
    text: "Her atama ve adaylık yazılı, ölçülebilir kriterlere bağlıdır. Puanlar herkese açıktır.",
  },
  {
    title: "Devlet okul gibi çalışır.",
    text: "Dileyen herkese ücretsiz eğitim verir. Eğitimi bitirene araç, alan ve destek sağlar. Ücret istemez.",
  },
  {
    title: "Üç serbestlik: hayat, seyahat, fikir.",
    text: "Gençlerin nasıl yaşayacağına, nereye gideceğine ve ne düşüneceğine devlet karar vermez.",
  },
  {
    title: "Sanat temelli, sakin yönetim.",
    text: "Kamuda ve partide saldırgan dil yoktur. Sanat, yönetimin süsü değil yöntemidir.",
  },
  {
    title: "Ölçülebilir söz.",
    text: "Her vaat bir göstergeye ve tarihe bağlanır. Tutmayan söz için açık hesap verilir.",
  },
  {
    title: "Gençlerle birlikte yazılan siyaset.",
    text: "Program, bütçe önerileri ve adaylar açık süreçlerle belirlenir.",
  },
];

export default function IlkelerPage() {
  return (
    <>
      <PageHero
        eyebrow="Temel ilkeler"
        title="Yedi ilke, tek yön"
        lead="Sakin, net ve ölçülebilir bir siyaset dili. Bağıran büyük harf yok."
      />
      <section className="container-site py-14 sm:py-16">
        <ol className="space-y-4">
          {principles.map((item, index) => (
            <li
              key={item.title}
              className="rounded-card border border-ink/10 bg-white/80 p-5 shadow-soft sm:p-6"
            >
              <div className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-cream">
                  {index + 1}
                </span>
                <div>
                  <h2 className="text-lg font-bold text-ink sm:text-xl">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {item.text}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
