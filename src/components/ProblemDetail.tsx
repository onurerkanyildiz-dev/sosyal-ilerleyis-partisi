import Link from "next/link";
import { Callout } from "@/components/Callout";
import { ExplainFlow } from "@/components/ExplainFlow";
import { Reveal } from "@/components/Reveal";
import { ShareBar } from "@/components/ShareBar";
import { SourceNote } from "@/components/SourceNote";
import { SalaryCalculator } from "@/components/SalaryCalculator";
import type { Eksik } from "@/lib/content";

export function ProblemDetail({ item }: { item: Eksik }) {
  const neden =
    "nedenOnemli" in item && typeof item.nedenOnemli === "string"
      ? item.nedenOnemli
      : "Bu sorun gençlerin üretme, yönetme ve özgürce yaşama imkânını daraltır.";
  const hedef =
    "olculebilirHedef" in item && typeof item.olculebilirHedef === "string"
      ? item.olculebilirHedef
      : "Her çözüm bir göstergeye ve tarihe bağlanır; tutmayan sözün hesabı açıkça verilir.";

  return (
    <div>
      <div className="container-site py-12 sm:py-16">
        <p className="eyebrow">Eksik {String(item.no).padStart(2, "0")}</p>
        {"altBaslik" in item && item.altBaslik && (
          <p className="mt-3 text-sm font-semibold text-coral">
            {item.altBaslik}
          </p>
        )}
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          {item.baslik}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Bu sayfada sorunu, gençler için neden önemli olduğunu, çözümümüzü ve
          ölçülebilir hedefi adım adım okuyabilirsiniz.
        </p>
      </div>

      <ExplainFlow
        title="Bu eksik nasıl çözülür?"
        steps={[
          {
            label: "Sorun",
            title: "Ne oluyor?",
            text: item.sorun.slice(0, 160) + (item.sorun.length > 160 ? "…" : ""),
          },
          {
            label: "Neden önemli",
            title: "Gençleri nasıl etkiler?",
            text: neden,
          },
          {
            label: "Çözüm",
            title: "Ne yapacağız?",
            text: item.cozumler[0],
          },
          {
            label: "Sonuç",
            title: "Nasıl ölçeceğiz?",
            text: hedef,
          },
        ]}
      />

      <div className="container-site grid gap-6 pb-6 lg:grid-cols-2">
        <Reveal>
          <article className="ink-panel h-full p-6 sm:p-8">
            <h2 className="relative text-sm font-semibold uppercase tracking-[0.16em] text-coral">
              Sorun — veri
            </h2>
            <p className="relative mt-4 text-base leading-relaxed text-cream/90">
              {item.sorun}
            </p>
            <div className="relative mt-6 border-t border-white/10 pt-4 text-cream/70">
              <SourceNote>{item.kaynak}</SourceNote>
            </div>
          </article>
        </Reveal>
        <Reveal delay={80}>
          <article className="card-surface h-full p-6 sm:p-8">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-info">
              Neden gençleri ilgilendirir?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {neden}
            </p>
            <div className="mt-6">
              <Callout tone="coral" title="Ölçülebilir hedef">
                {hedef}
              </Callout>
            </div>
          </article>
        </Reveal>
      </div>

      <div className="container-site py-8">
        <Reveal>
          <article className="card-surface p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-ink">Çözümümüz</h2>
            <p className="mt-2 text-sm text-muted">
              Her madde somut bir uygulama adımıdır. Slogan değil, yapılacak iş.
            </p>
            <ol className="step-progress mt-8 space-y-5 pl-2">
              {item.cozumler.map((cozum, index) => (
                <li key={cozum} className="relative flex gap-4 pl-8">
                  <span className="absolute left-0 top-0 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-coral text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-1.5 text-sm leading-relaxed text-text sm:text-base">
                    {cozum}
                  </p>
                </li>
              ))}
            </ol>
          </article>
        </Reveal>
      </div>

      {"etkilesim" in item && item.etkilesim === "maas-hesaplayici" && (
        <div className="container-site py-6">
          <Reveal>
            <SalaryCalculator />
          </Reveal>
        </div>
      )}

      <div className="container-site flex flex-col gap-6 border-t border-ink/10 py-10">
        <Callout tone="info" title="Sizin fikriniz de programın parçası">
          Bu konuda gözlemlediğiniz bir veri veya çözüm öneriniz varsa Fikir
          Borsası’na yazın. En çok destek alan öneriler her çeyrek yönetime
          girer.
        </Callout>
        <Link href="/katil#fikir-borsasi" className="btn-primary w-fit">
          Fikir Borsası&apos;na yaz
        </Link>
        <ShareBar title={item.baslik} path={`/eksikler/${item.slug}`} />
      </div>
    </div>
  );
}
