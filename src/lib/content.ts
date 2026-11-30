import eksiklerData from "../../content/eksikler.json";
import hatlarData from "../../content/hatlar.json";
import sabitlerData from "../../content/sabitler.json";
import sssData from "../../content/sss.json";
import statsData from "../../content/stats.json";

export type Eksik = (typeof eksiklerData)[number];
export type Hat = (typeof hatlarData)[number];
export type Soru = (typeof sssData)[number];

export const eksikler = eksiklerData;
export const hatlar = hatlarData;
export const sabitler = sabitlerData;
export const sss = sssData;
export const stats = statsData;

export function getEksik(slug: string) {
  return eksikler.find((item) => item.slug === slug);
}

export function getHat(slug: string) {
  return hatlar.find((item) => item.slug === slug);
}

export const navPrimary = [
  {
    label: "Biz Kimiz",
    href: "/hakkimizda",
    children: [
      { label: "Hakkımızda", href: "/hakkimizda" },
      { label: "İlkeler", href: "/ilkeler" },
      { label: "Neden şimdi", href: "/neden-simdi" },
    ],
  },
  {
    label: "Eksikler ve Çözümler",
    href: "/eksikler",
  },
  {
    label: "Üret Türkiye",
    href: "/uret-turkiye",
  },
  {
    label: "Nasıl Yöneteceğiz",
    href: "/liyakat",
    children: [
      { label: "Liyakat", href: "/liyakat" },
      { label: "Sanat ve sükûnet", href: "/sanat-ve-sukunet" },
      { label: "Özgürlükler", href: "/ozgurlukler" },
    ],
  },
] as const;

export const featuredEksikSlugs = [
  "siyasetci-maaslari",
  "genc-issizlik",
  "gida-fiyatlari",
] as const;
