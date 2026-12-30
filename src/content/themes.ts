import type { CaseSeed } from "./types";
import type { ArtDirection } from "../remotion/premium/art-direction";
import { getArtDirection as timenu } from "./timenull/theme";
import { getArtDirection as korex } from "./korex/theme";
import { getArtDirection as excode } from "./excode/theme";

/** Router tema milik folder content. Engine hanya memanggil fungsi ini. */
export function getContentArtDirection(c: Pick<CaseSeed, "slug" | "subGenre" | "channel">): ArtDirection {
  if (c.channel === "korex") return korex(c);
  if (c.channel === "excode") return excode(c);
  if (c.channel === "timenull") return timenu(c);
  return excode(c);
}
