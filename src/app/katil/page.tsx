import type { Metadata } from "next";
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
        title="Birlikte yazalım"
        lead="Gönüllü ol, Fikir Borsası'na önerini bırak veya 30 yaş altı Gölge Kabine'ye başvur. Formlar kuruluş aşamasında stub'dır."
      />
      <section className="container-site py-14 sm:py-16">
        <KatilTabs />
      </section>
    </>
  );
}
