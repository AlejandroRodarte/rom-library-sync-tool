import type Title from "../../../classes/entities/title.new.class.js";
import GAME_VERSION_SYSTEMS_FOR_UNRELEASED_GAMES_PRIORITY_LIST from "../../../constants/games/game-version-systems-for-unreleased-roms-priority-list.constant.js";
import type { GameVersionSystem } from "../../../interfaces/games/game-version-system.interface.js";

const buildGameVersionSystemsListFromTitleAndBaseList = (
  title: Title,
  baseGameVersionSystemsList: GameVersionSystem[],
): GameVersionSystem[] => {
  const specialFlags = title.getGamesSetSpecialFlags("selected");
  const versionSystemsPriorityList: GameVersionSystem[] = [];
  if (specialFlags.allGamesAreUnreleased)
    versionSystemsPriorityList.push(
      ...GAME_VERSION_SYSTEMS_FOR_UNRELEASED_GAMES_PRIORITY_LIST,
    );
  versionSystemsPriorityList.push(...baseGameVersionSystemsList);

  return versionSystemsPriorityList;
};

export default buildGameVersionSystemsListFromTitleAndBaseList;
