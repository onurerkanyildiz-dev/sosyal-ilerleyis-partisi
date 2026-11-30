import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/Callout";
import { ExplainFlow } from "@/components/ExplainFlow";
import { LineGrid } from "@/components/LineGrid";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { StepChain } from "@/components/StepChain";
import { StoryCard } from "@/components/StoryCard";
import { NetworkMark } from "@/components/illustrations/BrandMarks";

export const metadata: Metadata = {
  title: "Üret Türkiye",
  description:
    "Fikrin var mı? Gerisini devlet yürür. Fikirden ihracata 7 adım, hiçbir ücret yok.",
};

const rules = [
  {
    title: "Talep haritası",
    text: "Kontenjan ildeki pazara göre açılır. Herkes aynı ürünü üretmez; israf ve rekabet körlüğü önlenir.",
  },
  {
    title: "Başarısızlık hakkı",
    text: "Tutmayan girişimde ceza ya da borç yok. İkinci başvuru serbest. Risk gençte değil, öğrenmede.",
  },
  {
    title: "Açık karne",
    text: "İl il sonuçlar her çeyrek yayımlanır. Tutmayan hat kapatılır; başarılı hat büyür.",
  },
];

const journey = [
  { age: "18", title: "İlk fikir", text: "Fikir Borsası’na ilk önerisini yazar." },
  { age: "19", title: "Yola çıkar", text: "Keşif Kartı ile Anadolu’yu dolaşır." },
  { age: "20", title: "Kamp", text: "6 haftalık ücretsiz üretim kampına katılır." },
  { age: "21", title: "Atölye", text: "Kendi atölyesini ya da kooperatifini kurar." },
  { age: "24", title: "İhracat", text: "İlk ürününü yurt dışına satar." },
  { age: "26", title: "Mentor", text: "İki gence yol gösterir, iyiliği devreder." },
  { age: "30", title: "Yönetir", text: "Liyakat puanıyla belediye meclisine aday olur." },
];

const funding = [
  {
    title: "Siyasetin maliyetini düşürmek",
    text: "Maaş tavanı, çift maaşın sonu, makam aracı düzeni — tasarruf üretim fonuna.",
  },
  {
    title: "İsrafı kalıcı olarak kesmek",
    text: "Kamuda 2024–2025’te 484 milyar TL tasarruf açıklandı. Biz bunu geçici genelge değil, kalıcı kanun yapacağız.",
  },
  {
    title: "Dağınık destekleri birleştirmek",
    text: "Gençlik, girişimcilik ve tarım destekleri Üret Türkiye çatısında toplanır; mükerrerlik biter.",
  },
  {
    title: "Üretimden doğan gelir",
    text: "Üreten her genç vergi öder, her ihracat ülkeye döviz getirir. Program kendini besler.",
  },
  {
    title: "Pilotla başla, sonuçla büyü",
    text: "Önce pilot iller. Açık karnede başarılı olan hat büyür, olmayan kapanır.",
  },
];

export default function UretTurkiyePage() {
  return (
    <>
      <PageHero
        eyebrow="Program"
        title="Fikrin var mı? Gerisini devlet yürür."
        lead="Üret Türkiye, fikri olan bir genç ile ihracatçı bir üretici arasındaki yolun tamamını devletin ücretsiz yürümesidir. Bu bir program vaadidir; partimiz iktidara geldiğinde uygulanacaktır."
      />

      <ExplainFlow
        title="Programı dört cümlede anlayın"
        steps={[
          {
            label: "Sorun",
            title: "Genç üretime giremiyor",
            text: "Sermaye, kefil, alan ve mentor yoksa fikir atölyeye dönüşmez; genç ya bekler ya gider.",
          },
          {
            label: "Neden önemli",
            title: "İş vaadi yetmez",
            text: "İşveren olmak, vergi ödemek ve mentorluk yapmak ülkede kalıcı istihdam üretir.",
          },
          {
            label: "Çözüm",
            title: "7 adım, 10 hat",
            text: "Başvurudan ihracata ücretsiz yol. Karşılık: iki yeni gence mentorluk.",
          },
          {
            label: "Sonuç",
            title: "Açık karne",
            text: "Kamptan üretime geçiş ve üçüncü yılda ayakta kalan işletme oranı il il yayımlanır.",
          },
        ]}
      />

      <section className="container-site grid items-center gap-8 py-8 lg:grid-cols-2">
        <Reveal>
          <NetworkMark className="w-full" />
        </Reveal>
        <div>
          <h2 className="section-title">Nasıl işler?</h2>
          <p className="section-lead">
            Sol düğüm fikir, sağ düğüm ihracat. Ortadaki halkalar kamp, alan,
            mentor ve pazardır. Hiçbir adımda “tanıdığın var mı?” diye sorulmaz.
          </p>
          <Callout tone="coral" title="Tek karşılık">
            Ücret yok. Programı bitiren her genç, iki yeni gence mentorluk yaparak
            iyiliği devreder.
          </Callout>
        </div>
      </section>

      <section className="container-site py-14 sm:py-16">
        <h2 className="section-title">Fikirden ihracata 7 adım</h2>
        <p className="section-lead">Hiçbir ücret yok. Adımlar sırayla ilerler.</p>
        <div className="mt-8">
          <StepChain />
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white/50 py-14 sm:py-16">
        <div className="container-site">
          <h2 className="section-title">Kurallar — suiistimali nasıl önleriz?</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {rules.map((rule, index) => (
              <Reveal key={rule.title} delay={index * 70}>
                <article className="card-surface h-full p-5">
                  <h3 className="text-lg font-bold text-ink">{rule.title}</h3>
                  <p className="mt-2 text-sm text-muted">{rule.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-14 sm:py-16">
        <h2 className="section-title">Üç gencin yolculuğu</h2>
        <p className="section-lead">
          Temsili örnekler — programın nasıl görüneceğini anlatır. Gerçek
          hikayelerle değiştirilecek.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <StoryCard
            title="Hat 01 · Aydın — Elif, 23"
            text="Ziraat okumadı. 6 haftalık kamptan sonra 1 dönüm hazine arazisinde anahtar teslim çilek serası alıyor. İlk hasatta ortak markayla Avrupa’ya satıyor. Üçüncü yılında iki gence mentorluk yapıyor."
          />
          <StoryCard
            title="Hat 03 · Erzurum — Mert, 21"
            text="Yurt dışına gitmeyi düşünüyordu. Ücretsiz ofis, bulut altyapısı ve yayıncı eşleştirmesiyle üç kişilik stüdyo kuruyor. Oyununu Erzurum’dan dünyaya satıyor, vergisi Erzurum’da kalıyor."
          />
          <StoryCard
            title="Hat 02 · Konya — Zeynep ve 6 arkadaşı"
            text="Güneş kooperatifi kuruyorlar. Okul ve spor salonu çatılarına panel kurup elektriği mahalleye uygun fiyatla satıyorlar. Belediye ikinci kooperatif için yer veriyor."
          />
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white/50 py-14 sm:py-16">
        <div className="container-site">
          <h2 className="section-title">18&apos;inden 30&apos;una</h2>
          <p className="section-lead">
            Sosyal İlerleyiş’le bir hayat. Hiçbir adımda tanıdık sorulmaz.
          </p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((step, index) => (
              <Reveal key={step.age} delay={index * 40}>
                <li className="card-surface p-5">
                  <p className="text-2xl font-extrabold text-coral">{step.age}</p>
                  <h3 className="mt-2 font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-site py-14 sm:py-16">
        <h2 className="section-title">Bunun parası nereden çıkacak?</h2>
        <p className="section-lead">
          En çok sorulan soru. Cevabımız beş kaynaklıdır; rakamlı model
          kurucumuz tarafından yayımlanacaktır.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {funding.map((item, index) => (
            <Reveal key={item.title} delay={index * 50}>
              <article className="card-surface h-full p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-coral">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-6">
          <Callout tone="info" title="Rakamlı model yolda">
            Ekonomist kurucumuzun hazırladığı maliyet ve getiri modeli
            kamuoyuyla paylaşılacak. Kaynak: Hazine ve Maliye Bakanlığı
            açıklaması, Ağustos 2026.
          </Callout>
        </div>
      </section>

      <section className="container-site pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="section-title">On üretim hattı</h2>
            <p className="section-lead">
              Sadece sera değil: on hat, on çözüm. Her hat bir eksike dokunur.
            </p>
          </div>
          <Link href="/katil" className="btn-secondary">
            İlgi göster
          </Link>
        </div>
        <div className="mt-8">
          <LineGrid />
        </div>
      </section>
    </>
  );
}
