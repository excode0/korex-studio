import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/wadah-siklon-vacuum.jpg";
import photo2 from "../assets/photos/motor-hisap-vacuum.jpg";
import photo3 from "../assets/photos/lantai-rumah-pengguna-vacuum.jpg";
import photo4 from "../assets/photos/pemisahan-sentrifugal-siklon.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "wadahSiklonVacuum": {
    photo: { src: assetUrl(photo1), credit: "www.vacuumcleanersplus.com.au", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · WADAH SIKLON VACUUM",
    note: "Wadah kerucut plastik vacuum cleaner tempat udara kotor berputar sentrifugal memisahkan debu dari alirannya ke dindingnya.",
    ready: true,
  },
  "motorHisapVacuum": {
    photo: { src: assetUrl(photo2), credit: "www.thevacuumfactory.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MOTOR HISAP VACUUM",
    note: "Motor penghisap vacuum yang menggerakkan udara kotor dari lantai melalui tabungnya ke wadah siklon pemisahnya.",
    ready: true,
  },
  "lantaiRumahPenggunaVacuum": {
    photo: { src: assetUrl(photo3), credit: "www.gossip-addict.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LANTAI RUMAH PENGGUNA VACUUM",
    note: "Permukaan lantai yang debu dan kotorannya dihisap vakum siklon dipisahkan dari udara bersih keluarnya setiap hari.",
    ready: true,
  },
  "pemisahanSentrifugalSiklon": {
    photo: { src: assetUrl(photo4), credit: "wiki2.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PEMISAHAN SENTRIFUGAL SIKLON",
    note: "Prinsip gaya sentrifugal yang memisahkan partikel debu berat ke dinding wadah dari udara bersih yang keluar atasnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "wadahSiklonVacuum",
  "bab-1": "motorHisapVacuum",
  "bab-2": "lantaiRumahPenggunaVacuum",
  "bab-3": "pemisahanSentrifugalSiklon",
  "bab-4": "wadahSiklonVacuum",
  "vonis": "motorHisapVacuum",
  "sesudahnya": "lantaiRumahPenggunaVacuum"
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  for (const cue of chapter.cues ?? []) {
    const want = norm(cue.asset.label);
    if (!want) continue;
    for (const v of Object.values(PHOTOS)) {
      const lab = norm(v.label.replace(/^(TOKOH|ARSIP)\s*·\s*/, ""));
      if (lab && (lab === want || lab.includes(want) || want.includes(lab))) return v;
    }
  }
  const key = chapterId ?? chapter.id;
  const mapped = BY_CHAPTER[key];
  if (mapped) return PHOTOS[mapped];
  const keys = Object.keys(PHOTOS) as Array<keyof typeof PHOTOS>;
  return PHOTOS[keys[Math.abs(salt) % keys.length]];
}

export function Footage({ c, chapter, chapterId, salt = 0, ...rest }: FootageProps) {
  const pick = pickFootage(c, chapter, salt, chapterId);
  return <EXFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/excode/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
