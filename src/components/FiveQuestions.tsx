import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { RoadmapMark } from "@/components/illustrations/BrandMarks";

const questions = [
  {
    no: "01",
    q: "Neden şimdi?",
    a: "Gençlerin bugün yaşadığı tablo, rakamlarla.",
    href: "/neden-simdi",
  },
  {
    no: "02",
    q: "Türkiye’de ne eksik?",
    a: "11 sorun ve her birine somut bir çözüm.",
    href: "/eksikler",
  },
  {
    no: "03",
    q: "Gençler nasıl üretici olacak?",
    a: "Üret Türkiye: fikirden ihracata ücretsiz yol.",
    href: "/uret-turkiye",
  },
  {
    no: "04",
    q: "Nasıl yöneteceğiz?",
    a: "Liyakat, bilim, temiz siyaset ve özgürlük.",
    href: "/liyakat",
  },
  {
    no: "05",
    q: "Bundan sonra ne olacak?",
    a: "Yol haritası, sözlerimiz ve size davetimiz.",
    href: "/katil",
  },
];

export function FiveQuestions() {
  return (
    <section className="container-site py-14 sm:py-16">
      <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="eyebrow">Bu sitede</p>
          <h2 className="section-title mt-3">Beş soru, beş cevap</h2>
          <p className="section-lead">
            Partiyi anlamak için bu sırayı izleyin. Her adım bir soruyu net
            cevaplar: sorun nedir, gençleri nasıl etkiler, çözümümüz nedir,
            sonucu nasıl ölçeriz.
          </p>
        </div>
        <Reveal>
          <RoadmapMark className="w-full" />
        </Reveal>
      </div>
      <ol className="mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        {questions.map((item, index) => (
          <Reveal key={item.no} delay={index * 70}>
            <Link
              href={item.href}
              className="group flex h-full flex-col rounded-card border border-ink/10 bg-white/85 p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-coral/30 hover:shadow-lift"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-coral">
                {item.no}
              </span>
              <h3 className="mt-3 text-base font-bold text-ink group-hover:text-coral">
                {item.q}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {item.a}
              </p>
              <span className="mt-4 text-sm font-semibold text-info">
                İncele →
              </span>
            </Link>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
