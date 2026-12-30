import type { CaseSeed } from "../content/types";

/** Label tampilan katalog — dipisah dari lib/cases agar komponen client
 *  (Catalog/CaseCard) tidak menarik seluruh ALL_CASES ke bundle browser. */
export const STATUS_LABEL: Record<CaseSeed["status"], string> = {
  "vonis-inkrah": "Vonis inkrah",
  berjalan: "Proses berjalan",
  "belum-terpecahkan": "Belum terpecahkan",
  historis: "Historis",
};

export const SUBGENRE_LABEL: Record<CaseSeed["subGenre"], string> = {
  pembunuhan: "Pembunuhan",
  "pembunuhan-berantai": "Pembunuhan berantai",
  "drama-pengadilan": "Drama pengadilan",
  korupsi: "Korupsi",
  penipuan: "Penipuan",
  terorisme: "Terorisme",
  "kejahatan-terorganisir": "Kejahatan terorganisir",
  penculikan: "Penculikan",
  "misteri-belum-terpecahkan": "Misteri belum terpecahkan",
  "kecelakaan-kelalaian": "Kelalaian massal",
  "kejahatan-siber": "Kejahatan siber",
  "fakta-menarik": "Fakta menarik",
  teknologi: "Teknologi",
};
