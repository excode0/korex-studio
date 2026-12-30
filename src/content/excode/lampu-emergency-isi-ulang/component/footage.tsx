import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/baterai-internal-lampu-emergency.jpg";
import photo2 from "../assets/photos/led-darurat-terang.jpg";
import photo3 from "../assets/photos/ruang-rumah-malam-padam.jpg";
import photo4 from "../assets/photos/sirkuit-deteksi-padam-otomatis.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "bateraiInternalLampuEmergency": {
    photo: { src: assetUrl(photo1), credit: "www.godsontechnology.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BATERAI INTERNAL LAMPU EMERGENCY",
    note: "Baterai isi ulang lampu darurat yang terisi otomatis listrik jaringan rumah siap menyala menerangi ruangan saat padam mendadak listriknya.",
    ready: true,
  },
  "ledDaruratTerang": {
    photo: { src: assetUrl(photo2), credit: "paceelectronics.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LED DARURAT TERANG",
    note: "Dioda pemancar lampu emergency isi ulang yang menyala otomatis oleh baterai internalnya saat listrik jaringan rumah total padam mendadak.",
    ready: true,
  },
  "ruangRumahMalamPadam": {
    photo: { src: assetUrl(photo3), credit: "www.nytimes.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUANG RUMAH MALAM PADAM",
    note: "Ruangan-ruangan rumah yang lampunya emergency isi ulangnya menerangi saat listrik jaringan malam hari mendadak padam total.",
    ready: true,
  },
  "sirkuitDeteksiPadamOtomatis": {
    photo: { src: assetUrl(photo4), credit: "next.gr", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SIRKUIT DETEKSI PADAM OTOMATIS",
    note: "Rangkaian sakelar otomatis lampu emergency yang mengalihkan daya baterainya menyalakan LED-nya saat jaringan listrik rumah terputus total.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "bateraiInternalLampuEmergency",
  "bab-1": "ledDaruratTerang",
  "bab-2": "ruangRumahMalamPadam",
  "bab-3": "sirkuitDeteksiPadamOtomatis",
  "bab-4": "bateraiInternalLampuEmergency",
  "vonis": "ledDaruratTerang",
  "sesudahnya": "ruangRumahMalamPadam"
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
