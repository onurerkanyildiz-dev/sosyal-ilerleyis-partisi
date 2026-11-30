import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { sabitler } from "@/lib/content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://onurerkanyildiz-dev.github.io/sosyal-ilerleyis-partisi"),
  title: {
    default: `${sabitler.partiAdi} (${sabitler.kisaAd})`,
    template: `%s · ${sabitler.kisaAd}`,
  },
  description:
    "Para değil, yetenek. Türkiye'nin her gencine yeteneğine göre üretme, yönetme ve özgürce yaşama imkânı.",
  openGraph: {
    title: `${sabitler.partiAdi} — ${sabitler.slogan}`,
    description:
      "Kuruluş aşamasındaki bir siyasi hareketin tanıtım sitesi. Üretim, liyakat ve özgürlük.",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
