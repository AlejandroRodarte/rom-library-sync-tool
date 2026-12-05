import type Title from "../../../classes/entities/title.new.class.js";
import type { GameVersionSystem } from "../../../interfaces/games/game-version-system.interface.js";

interface GameNameAndVersion {
  name: string;
  version: string;
}

const unselectManyTitleGamesByVersionSystemsPriorityList = (
  title: Title,
  versioningSystemsPriorityList: GameVersionSystem[],
): void => {
  if (!title.canUnselect()) return;

  for (const versionSystem of versioningSystemsPriorityList) {
    const versionedGames: GameNameAndVersion[] = [];

    title.selectedGames.values().forEach((game) => {
      const versionLabel = game.labels.keys().find((label) =>
        label.match(versionSystem.pattern),
      );

      if (typeof versionLabel !== "undefined")
        versionedGames.push({ name: game.name, version: versionLabel });
    });

    const versionedGamesFound = versionedGames.length > 0;
    if (!versionedGamesFound) continue;

    const gameNamesWithHighestVersion: string[] = [];
    let highestVersion: string = "";

    let firstVersion = true;
    for (const game of versionedGames) {
      if (firstVersion) {
        gameNamesWithHighestVersion.push(game.name);
        highestVersion = game.version;
        firstVersion = false;
        continue;
      }

      const result = versionSystem.compareFn(game.version, highestVersion);
      const sameVersionFound = result === 0;
      const newHighestVersionFound = result === 1;

      if (sameVersionFound) gameNamesWithHighestVersion.push(game.name);
      else if (newHighestVersionFound) {
        gameNamesWithHighestVersion.length = 0;
        gameNamesWithHighestVersion.push(game.name);
        highestVersion = game.version;
      }
    }

    for (const versionedGame of versionedGames) {
      const gameIsOfLowerVersion = !gameNamesWithHighestVersion.includes(
        versionedGame.name,
      );
      if (gameIsOfLowerVersion) title.unselectOneGame(versionedGame.name);
    }

    if (versionedGamesFound) {
      const nonVersionedGameNames = title.selectedGames
        .values()
        .filter(
          (game) =>
            !game.labels.keys().some((label) => label.match(versionSystem.pattern)),
        )
        .map((game) => game.name)
        .toArray();

      title.unselectManyGames(nonVersionedGameNames);
    }

    if (versionedGamesFound) break;
  }
};

export default unselectManyTitleGamesByVersionSystemsPriorityList;
