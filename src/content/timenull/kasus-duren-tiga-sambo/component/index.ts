import type { ReactElement } from "react";
import type { SceneProps } from "./scenes";
import {
  HookScene, KenaliOrangScene, MalamDurenScene, VersiResmiScene, PenyelidikanScene,
  BuktiSidangScene, PutusanAkhirScene, NamaYosuaScene,
} from "./scenes";

export const DOSSIER_SCENES: Record<string, (props: SceneProps) => ReactElement> = {
  prolog: HookScene,
  "bab-1": KenaliOrangScene,
  "bab-2": MalamDurenScene,
  "bab-3": VersiResmiScene,
  "bab-4": PenyelidikanScene,
  "bab-5": BuktiSidangScene,
  vonis: PutusanAkhirScene,
  sesudahnya: NamaYosuaScene,
};

export type { SceneProps };

export { Narasi } from "./narasi";
export { PHOTOS } from "./footage";
