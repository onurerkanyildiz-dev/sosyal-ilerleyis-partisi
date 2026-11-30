import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/Callout";
import { ExplainFlow } from "@/components/ExplainFlow";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BalanceMark } from "@/components/illustrations/BrandMarks";
import { yonetim } from "@/lib/content";

export const metadata: Metadata = {
  title: "Liyakat",
  description: "Liyakat önce partimizde başlar. Tek bağlılık: Anayasa ve liyakat.",
};

export default function LiyakatPage() {
  return (
    <>
      <PageHero
        eyebrow="Nasıl yöneteceğiz"
        title="Liyakat önce partimizde başlar"
        lead="Kendi içinde liyakati uygulamayan bir partinin devlette uygulayacağına kimse inanmaz. Bu sayfa yönetim modelimizi adım adım anlatır."
      />

      <ExplainFlow
        title="Yönetimi dört adımda okuyun"
        steps={[
          {
            label: "Sorun",
            title: "Torpil ve güvensizlik",
            text: "Atamalar gerekçesiz, maaşlar kopuk, kapalı yapılar etkiliyse gençler siyasetten uzaklaşır.",
          },
          {
            label: "Neden önemli",
            title: "Önce partide",
            text: "Devlete liyakat vaat eden parti, önce kendi içinde kör eleme ve açık puan uygular.",
          },
          {
            label: "Çözüm",
            title: "Liyakat + bilim + temizlik",
            text: "Tek bağlılık, Genç Profesörler, açık mal bildirimi, ilk 100 gün takvimi.",
          },
          {
            label: "Sonuç",
            title: "Ölçülebilir söz",
            text: "Atama şeffaflığı, maaş oranı, NEET ve makas endeksi — tutmayan sözün hesabı açık.",
          },
        ]}
      />

      <section className="container-site grid items-center gap-8 py-6 lg:grid-cols-2">
        <Reveal>
          <BalanceMark className="w-full" />
        </Reveal>
        <Callout tone="coral" title="Liyakatin ön şartı">
          Devlette tarikata, cemaate, kapalı yapılanmaya yer yok. Kimsenin
          inancına karışmayız; hiçbir yapı kadro yerleştiremez.
        </Callout>
      </section>

      <section className="container-site grid gap-6 py-10 sm:py-14 lg:grid-cols-2">
        <article className="card-surface p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-ink">Partide, ilk günden</h2>
          <ul className="mt-5 space-y-3">
            {yonetim.partide.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="ink-panel p-6 sm:p-8">
          <h2 className="relative text-xl font-extrabold">
            Devlette, program önerisi
          </h2>
          <ul className="relative mt-5 space-y-3">
            {yonetim.devlette.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-relaxed text-cream/85"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                {item}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="border-y border-ink/10 bg-white/50 py-14 sm:py-16">
        <div className="container-site">
          <p className="eyebrow">Liyakatin ön şartı</p>
          <h2 className="section-title mt-3">{yonetim.tekBaglilik.baslik}</h2>
          <p className="section-lead">{yonetim.tekBaglilik.giris}</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="card-surface p-6">
              <h3 className="font-bold text-ink">Partide, ilk günden</h3>
              <ul className="mt-4 space-y-3">
                {yonetim.tekBaglilik.partide.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
            <article className="card-surface p-6">
              <h3 className="font-bold text-ink">Devlette, program önerisi</h3>
              <ul className="mt-4 space-y-3">
                {yonetim.tekBaglilik.devlette.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="container-site py-14 sm:py-16">
        <p className="eyebrow">Bilimle yönetim</p>
        <h2 className="section-title mt-3">{yonetim.bilim.baslik}</h2>
        <p className="section-lead">{yonetim.bilim.giris}</p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["Nasıl seçilir?", yonetim.bilim.secim],
            ["Nasıl çalışır?", yonetim.bilim.calisma],
            ["Ne üretir?", yonetim.bilim.uretim],
          ].map(([title, items]) => (
            <article key={title as string} className="card-surface p-5">
              <h3 className="font-bold text-ink">{title as string}</h3>
              <ul className="mt-4 space-y-2">
                {(items as string[]).map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          Kurulun çevresinde, doçentler ve sahadan uzmanlardan oluşan geniş bir
          Uzman Ağı yer alır.
        </p>
      </section>

      <section className="container-site pb-10">
        <p className="eyebrow">Temiz siyaset</p>
        <h2 className="section-title mt-3">Siyasette kimse kendine çalışmaz</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {yonetim.temiz.map((item) => (
            <article key={item.baslik} className="card-surface p-5">
              <h3 className="font-bold text-ink">{item.baslik}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.metin}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm font-medium text-info">
          Bu kuralları iktidara gelince değil, kurulduğumuz gün kendimize
          uygulayacağız.
        </p>
      </section>

      <section className="container-site pb-10">
        <p className="eyebrow">İktidarda ilk 100 gün</p>
        <h2 className="section-title mt-3">Sözümüz ilk günden başlar</h2>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {yonetim.ilk100Gun.map((item) => (
            <li key={item.gun} className="card-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-coral">
                {item.gun}
              </p>
              <h3 className="mt-2 font-bold text-ink">{item.baslik}</h3>
              <p className="mt-2 text-sm text-muted">{item.metin}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-site pb-16">
        <p className="eyebrow">Ölçülebilir söz</p>
        <h2 className="section-title mt-3">Sözümüzü bununla ölçün</h2>
        <div className="mt-8 overflow-hidden rounded-card border border-ink/10 bg-white shadow-soft">
          <div className="grid grid-cols-[1fr_1.2fr] border-b border-ink/10 bg-ink text-sm font-semibold text-cream">
            <div className="px-4 py-3 sm:px-6">Söz</div>
            <div className="border-l border-white/10 px-4 py-3 sm:px-6">
              Gösterge
            </div>
          </div>
          {yonetim.olculebilir.map((row) => (
            <div
              key={row.soz}
              className="grid grid-cols-[1fr_1.2fr] border-b border-ink/5 text-sm last:border-b-0"
            >
              <div className="px-4 py-4 font-medium text-text sm:px-6">
                {row.soz}
              </div>
              <div className="border-l border-ink/5 px-4 py-4 text-muted sm:px-6">
                {row.gosterge}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          Tutmayan sözün hesabını açıkça vereceğiz.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/sanat-ve-sukunet" className="btn-secondary">
            Sanat ve sükûnet
          </Link>
          <Link href="/ozgurlukler" className="btn-secondary">
            Özgürlükler
          </Link>
        </div>
      </section>
    </>
  );
}
