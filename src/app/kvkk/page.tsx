import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "KVKK",
};

export default function KvkkPage() {
  return (
    <>
      <PageHero
        eyebrow="Kişisel veriler"
        title="KVKK aydınlatma ve açık rıza"
        lead="Siyasi görüş özel nitelikli kişisel veridir. Formlar bu metin hazır olmadan canlıya alınmaz."
      />
      <section className="container-site space-y-6 py-14 sm:py-16">
        <article className="rounded-card border border-ink/10 bg-white/80 p-6 shadow-soft sm:p-8">
          <h2 className="text-xl font-extrabold text-ink">Aydınlatma metni</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Placeholder: Avukat tarafından yazılacak aydınlatma metni burada yer
            alacak. Veri sorumlusu, işleme amaçları, saklama süreleri ve başvuru
            yolu belirtilecektir.
          </p>
        </article>
        <article className="rounded-card border border-ink/10 bg-white/80 p-6 shadow-soft sm:p-8">
          <h2 className="text-xl font-extrabold text-ink">Açık rıza metni</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Placeholder: Siyasi görüş içeren verilerin işlenmesine ilişkin açık
            rıza metni avukat tarafından hazırlanacaktır. Formlarda bu kutu
            varsayılan olarak işaretli değildir.
          </p>
        </article>
        <article className="rounded-card border border-ink/10 bg-white/80 p-6 shadow-soft sm:p-8">
          <h2 className="text-xl font-extrabold text-ink">Çerez politikası</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Placeholder: Çerez gerektirmeyen analitik (ör. Plausible)
            hedeflenir. Çerez bandı yalnızca zorunluysa ve varsayılanı
            &quot;reddet&quot; olacak şekilde kurulacaktır.
          </p>
        </article>
        <p className="rounded-card border border-coral/20 bg-coral/5 px-4 py-3 text-sm text-ink">
          Bu sayfadaki metinler hukuki metin değildir. Yayından önce avukat
          onayından geçmelidir.
        </p>
      </section>
    </>
  );
}
