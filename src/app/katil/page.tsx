import type { Metadata } from "next";
import { Callout } from "@/components/Callout";
import { ExplainFlow } from "@/components/ExplainFlow";
import { KatilTabs } from "@/components/KatilTabs";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Katıl",
  description:
    "Gönüllü ol, Fikir Borsası'na yaz veya 30 yaş altı Gölge Kabine'ye başvur.",
};

export default function KatilPage() {
  return (
    <>
      <PageHero
        eyebrow="Katıl"
        title="Partiyi birlikte yazıyoruz"
        lead="Gençler için değil, gençlerle. Gönüllü ol, Fikir Borsası’na önerini bırak veya 30 yaş altı Gölge Kabine’ye başvur."
      />

      <ExplainFlow
        title="Neden katılmalısın?"
        steps={[
          {
            label: "Sorun",
            title: "Pasif seyirci siyaseti",
            text: "Programlar kapalı odada yazılıp gençlere duyurulursa sahiplenme olmaz.",
          },
          {
            label: "Neden önemli",
            title: "Birlikte yazım",
            text: "Fikir, gönüllülük ve gölge kabine; partiyi sahadan besler.",
          },
          {
            label: "Çözüm",
            title: "Üç kapı",
            text: "Gönüllü ol · Fikir Borsası · Gölge Kabine — açık kriterler, 18+ kontrolü.",
          },
          {
            label: "Sonuç",
            title: "Kuruluş sonrası",
            text: "En çok oy alan öneriler yönetime girer; gölge bakanlar aylık rapor verir.",
          },
        ]}
      />

      <section className="container-site pb-4">
        <Callout tone="info" title="Kuruluş aşaması">
          Formlar stub’dır. KVKK metinleri hazır olmadan kişisel veri saklanmaz.
          18 yaş altı kabul edilmez; KVKK ve açık rıza kutuları varsayılan olarak
          işaretli değildir.
        </Callout>
      </section>

      <section className="container-site py-10 sm:py-14">
        <KatilTabs />
      </section>
    </>
  );
}
