import type { SceneSpec } from "../../../../lib/director";

/** SPESIFIKASI VISUAL — SSD NVMe vs SATA — Rel Cepat vs Jalan Lama Penyimpanan (channel excode). Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */
const base = (s: SceneSpec): SceneSpec => s;

export const SPECS: Record<string, SceneSpec> = {
  "prolog": base({
    objective: "Rel PCIe melawan jalan lama SATA",
    subject: "SSD NVMe vs SATA — Rel Cepat vs Jalan Lama Penyimpanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-1": base({
    objective: "Enam ratus megabyte batas.",
    subject: "SSD NVMe vs SATA — Rel Cepat vs Jalan Lama Penyimpanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-2": base({
    objective: "Jalan raya data komputer.",
    subject: "SSD NVMe vs SATA — Rel Cepat vs Jalan Lama Penyimpanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-3": base({
    objective: "PCIe khusus kilat.",
    subject: "SSD NVMe vs SATA — Rel Cepat vs Jalan Lama Penyimpanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "bab-4": base({
    objective: "Aplikasi membuka sekejap.",
    subject: "SSD NVMe vs SATA — Rel Cepat vs Jalan Lama Penyimpanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "vonis": base({
    objective: "Ribuan antrian melawan satu antrian warisan.",
    subject: "SSD NVMe vs SATA — Rel Cepat vs Jalan Lama Penyimpanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
  "sesudahnya": base({
    objective: "PCIe adalah jalan raya, SATA jalan setapak lama.",
    subject: "SSD NVMe vs SATA — Rel Cepat vs Jalan Lama Penyimpanan",
    action: "Panggung perlahan mendekat (slow push)",
    emotion: "Rasa ingin tahu",
    medium: "motion-graphic", composition: "cinematic-wide", camera: "slow-push",
    motionEvents: ["scene-progress"],
    transitionIn: "dip-to-black", transitionOut: "dip-to-black",
  }),
};
