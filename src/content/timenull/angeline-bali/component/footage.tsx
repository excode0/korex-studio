export type PhotoAsset = {
  src: string;
  credit: string;
  license: string;
  sourceUrl: string;
  position?: string;
};

const BASE = "assets/photos/angeline-bali/";

export const PHOTOS = {
  sanurSunset: {
    src: `${BASE}sanur-sunset.jpg`,
    credit: "HK Woo / Wikimedia Commons · dipotong",
    license: "CC BY 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jl._Sanur_Beach_Street_Walk,_Sanur_Kaja,_Denpasar_Sel.,_Kota_Denpasar,_Bali_80227,_Indonesia_-_panoramio.jpg",
    position: "center 48%",
  },
  sanurBeach: {
    src: `${BASE}sanur-beach-sunrise.jpg`,
    credit: "Sententiosus / Wikimedia Commons",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sanur_Beach,_Bali.jpg",
    position: "center 54%",
  },
  denpasar: {
    src: `${BASE}denpasar-bajra-sandhi.jpg`,
    credit: "trezy humanoiz / Wikimedia Commons",
    license: "CC BY 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Bajra_Sandhi_Monument_Denpasar_Bali_Indonesia.jpg",
    position: "center 52%",
  },
} satisfies Record<string, PhotoAsset>;
