import type { Metadata } from "next";
import { Callout } from "@/components/Callout";
import { ExplainFlow } from "@/components/ExplainFlow";
import { PageHero } from "@/components/PageHero";
import { ProblemCard } from "@/components/ProblemCard";
import { Reveal } from "@/components/Reveal";
import { eksikler } from "@/lib/content";

export const metadata: Metadata = {
  title: "Eksikler ve çözümler",
};

export default function EksiklerPage() {
  return (
    <>
      <PageHero
        eyebrow="11 eksik"
        title="Eksikler ve çözümler"
        lead="Türkiye’nin 11 eksiği. Her birinin yanında bir veri, her çözümün yanında ölçülebilir bir hedef var. Kartlara tıklayarak sorun → neden → çözüm → ölçüm akışını okuyun."
      />

      <ExplainFlow
        title="Bu bölüm nasıl okunur?"
        steps={[
          {
            label: "Sorun",
            title: "Veriyle tanım",
            text: "Her eksik bir rakam veya gözlemle açılır. Kaynak satırı sayfanın altında.",
          },
          {
            label: "Neden önemli",
            title: "Genç etkisi",
            text: "Aynı sorun gençlerin üretme, barınma, kalma veya güvenini nasıl etkiler?",
          },
          {
            label: "Çözüm",
            title: "Somut adımlar",
            text: "Liste slogan değil; uygulanacak politika ve kurumsal adımlardır.",
          },
          {
            label: "Sonuç",
            title: "Gösterge",
            text: "Tutmayan sözün hesabını açıkça vereceğimiz ölçütler yazılır.",
          },
        ]}
      />

      <section className="container-site pb-6">
        <Callout tone="info" title="Şeffaflık notu">
          Rakamlar Aralık 2026 itibarıyla derlenmiştir. Yayından önce birincil
          kaynaktan yeniden doğrulanacaktır.
        </Callout>
      </section>

      <section className="container-site py-10 sm:py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {eksikler.map((item, index) => (
            <Reveal key={item.slug} delay={(index % 3) * 50}>
              <ProblemCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
