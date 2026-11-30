import type { Metadata } from "next";
import Link from "next/link";
import { LineGrid } from "@/components/LineGrid";
import { PageHero } from "@/components/PageHero";
import { StepChain } from "@/components/StepChain";
import { StoryCard } from "@/components/StoryCard";

export const metadata: Metadata = {
  title: "Üret Türkiye",
  description:
    "Fikrin var mı? Gerisini devlet yürür. Fikirden ihracata 7 adım, hiçbir ücret yok.",
};

const rules = [
  {
    title: "Talep haritası",
    text: "Kontenjan ildeki pazara göre açılır. Herkes aynı ürünü üretmez.",
  },
  {
    title: "Başarısızlık hakkı",
    text: "Tutmayan girişimde ceza ya da borç yok. İkinci başvuru serbest.",
  },
  {
    title: "Açık karne",
    text: "İl il sonuçlar her çeyrek yayımlanır. Tutmayan hat kapatılır.",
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
    text: "Maaş tavanı, çift maaşın sonu, makam aracı düzeni.",
  },
  {
    title: "İsrafı kalıcı olarak kesmek",
    text: "Kamuda 2024–2025’te 484 milyar TL tasarruf açıklandı. Biz bunu geçici genelge değil, kalıcı kanun yapacağız.",
  },
  {
    title: "Dağınık destekleri birleştirmek",
    text: "Gençlik, girişimcilik ve tarım destekleri Üret Türkiye çatısında toplanır.",
  },
  {
    title: "Üretimden doğan gelir",
    text: "Üreten her genç vergi öder, her ihracat ülkeye döviz getirir.",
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
        lead="Bir fikri olan genç ile ihracat yapan bir üretici arasındaki yolun tamamı ücretsiz. Karşılığında tek bir şey istiyoruz: iki yeni gence mentorluk. Üret Türkiye, iktidarda uygulanacak bir devlet programı önerisidir."
      />

      <section className="container-site py-14 sm:py-16">
        <h2 className="section-title">Fikirden ihracata 7 adım</h2>
        <p className="section-lead">Hiçbir ücret yok.</p>
        <div className="mt-8">
          <StepChain />
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white/50 py-14 sm:py-16">
        <div className="container-site">
          <h2 className="section-title">Kurallar</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {rules.map((rule) => (
              <article key={rule.title} className="card-surface p-5">
                <h3 className="text-lg font-bold text-ink">{rule.title}</h3>
                <p className="mt-2 text-sm text-muted">{rule.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-14 sm:py-16">
        <h2 className="section-title">Üç gencin yolculuğu</h2>
        <p className="section-lead">
          Bu hikayeler, programın nasıl işleyeceğini göstermek için yazılmış
          temsili örneklerdir.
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
            Hiçbir adımda “tanıdığın var mı?” diye sorulmaz.
          </p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((step) => (
              <li key={step.age} className="card-surface p-5">
                <p className="text-2xl font-extrabold text-coral">{step.age}</p>
                <h3 className="mt-2 font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-site py-14 sm:py-16">
        <h2 className="section-title">Bunun parası nereden çıkacak?</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {funding.map((item, index) => (
            <article key={item.title} className="card-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-coral">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 rounded-card border border-info/20 bg-info/5 px-4 py-3 text-sm text-info">
          Rakamlı model yolda — ekonomist kurucumuzun hazırladığı maliyet ve
          getiri modeli kamuoyuyla paylaşılacak.
        </p>
      </section>

      <section className="container-site pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="section-title">On üretim hattı</h2>
            <p className="section-lead">Sadece sera değil: on hat, on çözüm.</p>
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
