import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { sss } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sık sorulan sorular",
};

export default function SssPage() {
  return (
    <>
      <PageHero
        eyebrow="SSS"
        title="Zor sorular ve cevaplarımız"
        lead="Kısa, net, bağırmaz. Ayrıntılı modeller yakında."
      />
      <section className="container-site space-y-4 py-14 sm:py-16">
        {sss.map((item) => (
          <details
            key={item.soru}
            className="group rounded-card border border-ink/10 bg-white/80 p-5 shadow-soft open:shadow-lift"
          >
            <summary className="cursor-pointer list-none text-base font-bold text-ink marker:content-none">
              <span className="flex items-start justify-between gap-4">
                {item.soru}
                <span className="text-coral transition group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {item.cevap}
            </p>
          </details>
        ))}
      </section>
    </>
  );
}
