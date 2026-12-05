import ALL_GAME_LANGUAGES_SET from "../../../constants/games/all-game-languages-set.constant.js";
import type { GameLanguage } from "../../../types/games/game-language.type.js";

const isRomLanguage = (s: string): s is GameLanguage =>
  ALL_GAME_LANGUAGES_SET.has(s);

export default isRomLanguage;
