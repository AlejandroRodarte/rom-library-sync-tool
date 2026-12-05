import type { GameLanguage } from "../../types/games/game-language.type.js";

export interface GameLabelsAndLanguages {
  labels: Set<string>;
  languages: Set<GameLanguage>;
}
