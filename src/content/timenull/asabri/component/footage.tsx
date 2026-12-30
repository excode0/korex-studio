export type PhotoAsset = {
  src: string;
  credit: string;
  license: string;
  sourceUrl: string;
  position?: string;
};

const BASE = "assets/photos/asabri/";

export const PHOTOS = {
  gedungAsabri: {
    src: `${BASE}gedung-asabri.jpg`,
    credit: "Akhmad Fauzi / Wikimedia Commons",
    license: "CC BY 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Gedung_Asabri_-_panoramio.jpg",
    position: "center 48%",
  },
  bursaEfek: {
    src: `${BASE}gedung-bursa-efek.jpg`,
    credit: "Bursa Efek Indonesia / Wikimedia Commons",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Gedung-bursa-efek-1_(1).jpg",
    position: "center 48%",
  },
} satisfies Record<string, PhotoAsset>;
