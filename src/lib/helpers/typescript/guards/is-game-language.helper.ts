import { ALL_GAME_LANGUAGES_SET } from "../../../constants/games/all-game-languages.constant.js";
import type { GameLanguage } from "../../../types/games/game-language.type.js";

const isGameLanguage = (s: string): s is GameLanguage =>
  ALL_GAME_LANGUAGES_SET.has(s as GameLanguage);

export default isGameLanguage;
