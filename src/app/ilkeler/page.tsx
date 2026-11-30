import type { Metadata } from "next";
import { Callout } from "@/components/Callout";
import { ExplainFlow } from "@/components/ExplainFlow";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BalanceMark } from "@/components/illustrations/BrandMarks";
import { ilkeler } from "@/lib/content";

export const metadata: Metadata = {
  title: "İlkeler",
  description: "Sekiz temel ilke — her kararımızın süzgeci.",
};

export default function IlkelerPage() {
  return (
    <>
      <PageHero
        eyebrow="Sekiz temel ilke"
        title="Her kararımızın süzgeci"
        lead="İlkeler slogan değildir. Program yazılırken, aday seçilirken ve kamu politikası önerilirken bu sekiz süzgeçten geçer."
      />

      <ExplainFlow
        title="İlkeler ne işe yarar?"
        steps={[
          {
            label: "Sorun",
            title: "Slogan siyaseti",
            text: "Vaadi ölçülmeyen, bağlılığı belirsiz siyaset gençleri yorar ve güvensizlik üretir.",
          },
          {
            label: "Neden önemli",
            title: "Güven ve yön",
            text: "Gençler “bu parti neye bağlı?” sorusuna net cevap ister. İlke tablosu o cevaptır.",
          },
          {
            label: "Çözüm",
            title: "Sekiz süzgeç",
            text: "Üretim, liyakat, eğitim, özgürlük, sükûnet, ölçüm, birlikte yazım, tek bağlılık.",
          },
          {
            label: "Sonuç",
            title: "Tutarlı karar",
            text: "Her vaat bir göstergeye bağlanır; tarikat/cemaat kadrolaşmasına yer yoktur.",
          },
        ]}
      />

      <section className="container-site grid items-center gap-8 py-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <BalanceMark className="w-full" />
        </Reveal>
        <Callout tone="ink" title="Okuma anahtarı">
          Sol taraf “torpil ve bağıran siyaset”, sağ taraf “liyakat ve sakin
          üretim”tir. Sekiz ilke teraziyi sağa çeker. 8. ilke — tek bağlılık —
          liyakatin ön şartıdır.
        </Callout>
      </section>

      <section className="container-site py-14 sm:py-16">
        <ol className="grid gap-4 md:grid-cols-2">
          {ilkeler.map((item, index) => (
            <Reveal key={item.no} delay={(index % 2) * 60}>
              <li className="card-surface flex h-full gap-4 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-cream">
                  {item.no}
                </span>
                <div>
                  <h2 className="text-lg font-bold text-ink sm:text-xl">
                    {item.baslik}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.ozet}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
