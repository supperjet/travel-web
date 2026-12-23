import { resourceUrl } from "./resource";

export const images = {
  home: {
    sealShanghai: resourceUrl("/images/web/seal-shanghai.webp"),
    bundNight: resourceUrl("/images/web/bund-night.webp"),
    shikumen: resourceUrl("/images/web/shanghai-shikumen.webp"),
    bundBuildings: resourceUrl("/images/web/shanghai-bund-buildings.webp"),
    suzhouCreek: resourceUrl("/images/web/shanghai-suzhou-creek.webp"),
    wukangBuilding: resourceUrl("/images/web/shanghai-wukang-building.webp"),
    yuyuan: resourceUrl("/images/web/shanghai-yuyuan.webp"),
    yuyuanLantern: resourceUrl("/images/web/shanghai-yuyuan-lantern.webp"),
    watertown: resourceUrl("/images/web/shanghai-watertown.webp"),
    xiaolongbao: resourceUrl("/images/web/shanghai-xiaolongbao.webp"),
    pipa: resourceUrl("/images/web/shanghai-pipa.webp"),
    luogushu: resourceUrl("/images/web/shanghai-luogushu.webp"),
    rongxiu: resourceUrl("/images/web/shanghai-rongxiu.webp"),
    qipao: resourceUrl("/images/web/shanghai-qipao.webp"),
    hero: resourceUrl("/images/web/shanghai-banner-2.webp"),
    mist: resourceUrl("/images/web/hero-mist.webp"),
  },
  concierge: {
    hero: resourceUrl("/images/web/concierge-hero.webp"),
  },
  hosts: {
    hero: resourceUrl("/images/web/universe-fv-pc.webp"),
    catalog: resourceUrl("/images/web/shanghai-bund.webp"),
    dinner: resourceUrl("/images/web/host-memory-dinner-aerial-nwm.webp"),
    bundNight: resourceUrl("/images/host/shared/gallery/bund-lookback-night.webp"),
    nightlife: resourceUrl("/images/host/shared/gallery/club-night-v3.webp"),
  },
  googleIcon: "https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg",
} as const;
