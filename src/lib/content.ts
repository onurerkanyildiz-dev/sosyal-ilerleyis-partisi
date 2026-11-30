import eksiklerData from "../../content/eksikler.json";
import hatlarData from "../../content/hatlar.json";
import ilkelerData from "../../content/ilkeler.json";
import sabitlerData from "../../content/sabitler.json";
import sssData from "../../content/sss.json";
import statsData from "../../content/stats.json";
import yonetimData from "../../content/yonetim.json";

export type Eksik = (typeof eksiklerData)[number];
export type Hat = (typeof hatlarData)[number];
export type Soru = (typeof sssData)[number];
export type Ilke = (typeof ilkelerData)[number];

export const eksikler = eksiklerData;
export const hatlar = hatlarData;
export const ilkeler = ilkelerData;
export const sabitler = sabitlerData;
export const sss = sssData;
export const stats = statsData;
export const yonetim = yonetimData;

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
  },
] as const;

export const featuredEksikSlugs = [
  "siyasetci-maaslari",
  "genc-issizlik",
  "gida-fiyatlari",
] as const;

export const pillars = [
  {
    title: "Üret",
    eyebrow: "Vergi değil, üretici",
    text: "Devletin işi gençlerden vergi toplamak değil, onları üretici yapmak.",
  },
  {
    title: "Özgürleş",
    eyebrow: "Hayat, yol, fikir",
    text: "Gençlerin nasıl yaşayacağına, nereye gideceğine, ne düşüneceğine devlet karışmaz.",
  },
  {
    title: "Yönet",
    eyebrow: "Kabiliyet yönetir",
    text: "Parası ya da tanıdığı olan değil, işi en iyi yapan yönetir.",
  },
] as const;
