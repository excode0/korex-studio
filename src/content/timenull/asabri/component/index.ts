import type { ReactElement } from "react";
import type { SceneProps } from "../../../dossier-types";
import {
  PrologScene, MandatScene, AuditScene, VonisPnScene,
  BandingScene, InkrahScene, VonisScene, SesudahScene,
} from "./scenes";

export const DOSSIER_SCENES: Record<string, (props: SceneProps) => ReactElement> = {
  prolog: PrologScene,
  "bab-1": MandatScene,
  "bab-2": AuditScene,
  "bab-3": VonisPnScene,
  "bab-4": BandingScene,
  "bab-5": InkrahScene,
  vonis: VonisScene,
  sesudahnya: SesudahScene,
};

export type { SceneProps };

export { Narasi } from "./narasi";
export { PHOTOS } from "./footage";
