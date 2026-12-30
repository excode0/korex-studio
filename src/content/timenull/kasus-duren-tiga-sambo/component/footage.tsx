export type PhotoAsset = {
  src: string;
  credit: string;
  license: string;
  sourceUrl: string;
  position?: string;
};

const BASE = "assets/photos/duren-tiga/";

export const PHOTOS = {
  duren: {
    src: `${BASE}duren-tiga.jpg`,
    credit: "Akhmad Fauzi / Wikimedia Commons",
    license: "CC BY 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kompleks_Polri_Duren_Tiga_-_panoramio.jpg",
    position: "center 52%",
  },
  magelang: {
    src: `${BASE}magelang.jpg`,
    credit: "handy.darklord / Wikimedia Commons",
    license: "FAL",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Magelang_alun_alun.JPG",
    position: "center 40%",
  },
  putri: {
    src: `${BASE}putri.jpg`,
    credit: "AntaraTV / Wikimedia Commons",
    license: "CC BY 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Putri_Candrawathi.jpg",
    position: "center 35%",
  },
  sambo: {
    src: `${BASE}sambo.jpg`,
    credit: "Polda Jawa Tengah / Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Irjen_Ferdy_Sambo_di_Mapolda_Jawa_Tengah_(cropped).jpg",
    position: "center 18%",
  },
  yosua: {
    src: `${BASE}yosua.jpg`,
    credit: "Wikimedia Commons",
    license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Nofriansyah_Yosua_Hutabarat.jpg",
    position: "center 20%",
  },
} satisfies Record<string, PhotoAsset>;
