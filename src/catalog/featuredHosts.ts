import type { MessageKey } from "../i18n/messages";
import type { CompanionSummary } from "./types";

export interface EditorialHost {
  slug: string;
  name: string;
  portraitUrl: string;
  biography: MessageKey;
  gallery: string[];
  ratings: CompanionSummary["ratings"];
}

const meiLinGallery = [
  "/images/mei-lin-gallery-01.webp",
  "/images/mei-lin-gallery-02.webp",
  "/images/mei-lin-gallery-03.webp",
  "/images/mei-lin-gallery-04.webp",
  "/images/mei-lin-gallery-06.webp",
  "/images/mei-lin-gallery-07.webp",
  "/images/mei-lin-gallery-08.webp",
  "/images/mei-lin-gallery-09.webp",
  "/images/mei-lin-gallery-10.webp"
];

const xiaoYuGallery = [
  "/images/dinner-rooftop.webp",
  "/images/dinner-sky-lounge.webp",
  "/images/dinner-table-close.webp",
  "/images/dinner-night.webp",
  "/images/club-night-v3.webp",
  "/images/club-dance.webp",
  "/images/bund-lookback.webp",
  "/images/bund-lookback-night.webp"
];

export const editorialHosts: EditorialHost[] = [
  { slug: "mei-lin", name: "Mei Lin", portraitUrl: "/images/host-01.webp", biography: "profiles.mei-lin", gallery: meiLinGallery, ratings: { sights: 9.2, food: 8.1, nightlife: 6.9 } },
  { slug: "xiao-yu", name: "Xiao Yu", portraitUrl: "/images/host-02.webp", biography: "profiles.xiao-yu", gallery: xiaoYuGallery, ratings: { sights: 8.5, food: 7.6, nightlife: 7.2 } },
  { slug: "an-qi", name: "An Qi", portraitUrl: "/images/host-03.webp", biography: "profiles.an-qi", gallery: xiaoYuGallery, ratings: { sights: 8.5, food: 8.5, nightlife: 7.3 } },
  { slug: "lin-na", name: "Lin Na", portraitUrl: "/images/host-04.webp", biography: "profiles.lin-na", gallery: xiaoYuGallery, ratings: { sights: 8.1, food: 8, nightlife: 8.8 } },
  { slug: "yue-yue", name: "Yue Yue", portraitUrl: "/images/host-05.webp", biography: "profiles.yue-yue", gallery: xiaoYuGallery, ratings: { sights: 8.9, food: 9.4, nightlife: 8.7 } },
  { slug: "chen-xi", name: "Chen Xi", portraitUrl: "/images/host-06.webp", biography: "profiles.chen-xi", gallery: xiaoYuGallery, ratings: { sights: 9.4, food: 8.9, nightlife: 9.1 } },
  { slug: "fei-fei", name: "Fei Fei", portraitUrl: "/images/host-07.webp", biography: "profiles.fei-fei", gallery: xiaoYuGallery, ratings: { sights: 9.3, food: 9.8, nightlife: 9.1 } },
  { slug: "ruo-xi", name: "Ruo Xi", portraitUrl: "/images/host-08.webp", biography: "profiles.ruo-xi", gallery: xiaoYuGallery, ratings: { sights: 7.9, food: 8.3, nightlife: 8.5 } },
  { slug: "tian-tian", name: "Tian Tian", portraitUrl: "/images/host-09.webp", biography: "profiles.tian-tian", gallery: xiaoYuGallery, ratings: { sights: 9.2, food: 7.9, nightlife: 7.6 } },
  { slug: "ke-ke", name: "Ke Ke", portraitUrl: "/images/host-10.webp", biography: "profiles.ke-ke", gallery: xiaoYuGallery, ratings: { sights: 8, food: 7.6, nightlife: 7.4 } },
  { slug: "xiao-wan", name: "Xiao Wan", portraitUrl: "/images/host-11.webp", biography: "profiles.xiao-wan", gallery: xiaoYuGallery, ratings: { sights: 9, food: 8.4, nightlife: 9.2 } },
  { slug: "nuo-nuo", name: "Nuo Nuo", portraitUrl: "/images/host-12.webp", biography: "profiles.nuo-nuo", gallery: xiaoYuGallery, ratings: { sights: 8.7, food: 9.2, nightlife: 7.8 } },
  { slug: "miao-miao", name: "Miao Miao", portraitUrl: "/images/host-13.webp", biography: "profiles.miao-miao", gallery: xiaoYuGallery, ratings: { sights: 8.6, food: 9.2, nightlife: 9.1 } },
  { slug: "xiao-xue", name: "Xiao Xue", portraitUrl: "/images/host-14.webp", biography: "profiles.xiao-xue", gallery: xiaoYuGallery, ratings: { sights: 7.6, food: 8.4, nightlife: 9.5 } },
  { slug: "ya-ya", name: "Ya Ya", portraitUrl: "/images/host-15.webp", biography: "profiles.ya-ya", gallery: xiaoYuGallery, ratings: { sights: 9.2, food: 9.3, nightlife: 7.5 } },
  { slug: "bei-bei", name: "Bei Bei", portraitUrl: "/images/host-16.webp", biography: "profiles.bei-bei", gallery: xiaoYuGallery, ratings: { sights: 9.7, food: 9.3, nightlife: 8 } },
  { slug: "qian-qian", name: "Qian Qian", portraitUrl: "/images/host-17.webp", biography: "profiles.qian-qian", gallery: xiaoYuGallery, ratings: { sights: 8, food: 8.4, nightlife: 7 } },
  { slug: "tong-tong", name: "Tong Tong", portraitUrl: "/images/host-18.webp", biography: "profiles.tong-tong", gallery: xiaoYuGallery, ratings: { sights: 7.5, food: 9.6, nightlife: 9.1 } },
  { slug: "wen-jing", name: "Wen Jing", portraitUrl: "", biography: "profiles.wen-jing", gallery: xiaoYuGallery, ratings: { sights: 8.8, food: 8.2, nightlife: 6.5 } },
  { slug: "su-su", name: "Su Su", portraitUrl: "", biography: "profiles.su-su", gallery: xiaoYuGallery, ratings: { sights: 7.9, food: 8.7, nightlife: 8.8 } },
  { slug: "ya-nan", name: "Ya Nan", portraitUrl: "", biography: "profiles.ya-nan", gallery: xiaoYuGallery, ratings: { sights: 9.4, food: 7.4, nightlife: 6.8 } },
];
