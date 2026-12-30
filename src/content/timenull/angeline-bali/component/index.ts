import type { ReactElement } from "react";
import type { SceneProps } from "../../../dossier-types";
import {
  PrologScene, AktScene, HilangScene, TemuanScene, BalikScene,
  SidangScene, VonisScene, SesudahScene,
} from "./scenes";

export const DOSSIER_SCENES: Record<string, (props: SceneProps) => ReactElement> = {
  prolog: PrologScene,
  "bab-1": AktScene,
  "bab-2": HilangScene,
  "bab-3": TemuanScene,
  "bab-4": BalikScene,
  "bab-5": SidangScene,
  vonis: VonisScene,
  sesudahnya: SesudahScene,
};

export type { SceneProps };

export { Narasi } from "./narasi";
export { PHOTOS } from "./footage";
