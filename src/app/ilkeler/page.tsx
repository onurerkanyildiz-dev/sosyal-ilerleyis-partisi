import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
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
        lead="Sakin, net ve ölçülebilir bir siyaset dili. Bağıran büyük harf yok."
      />
      <section className="container-site py-14 sm:py-16">
        <ol className="grid gap-4 md:grid-cols-2">
          {ilkeler.map((item) => (
            <li
              key={item.no}
              className="card-surface flex gap-4 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-6"
            >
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
          ))}
        </ol>
      </section>
    </>
  );
}
