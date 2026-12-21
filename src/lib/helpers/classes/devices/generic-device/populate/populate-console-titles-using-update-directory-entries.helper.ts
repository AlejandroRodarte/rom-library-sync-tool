import path from "node:path";
import { UPDATES } from "../../../../../constants/content-targets/content-target-names.constants.js";
import { READ } from "../../../../../constants/rights/rights.constants.js";
import databasePaths from "../../../../../objects/database-paths.object.js";
import type { Consoles } from "../../../../../types/consoles/consoles.type.js";
import dirExists from "../../../../extras/fs/dir-exists.helper.js";
import isUpdatesConsoleName from "../../../../typescript/guards/is-updates-console.name.helper.js";
import readdir from "../../../../wrappers/modules/fs/readdir.helper.js";
import type { RomFsType } from "../../../../../types/roms/rom-fs-type.type.js";
import { DIR, FILE } from "../../../../../constants/fs/fs-types.constants.js";
import Update from "../../../../../classes/entities/update.class.js";

const populateConsoleTitlesUsingUpdateDirectoryEntries = async (
  consoles: Consoles,
): Promise<void> => {
  for (const [consoleName, konsole] of consoles) {
    if (!isUpdatesConsoleName(consoleName)) continue;

    const consoleDatabaseUpdateDirpath =
      databasePaths.getConsoleUpdatesDatabaseDirpath(consoleName);

    const [dbPathExistsResult, dbPathExistsError] = await dirExists(
      consoleDatabaseUpdateDirpath,
      READ,
    );

    if (dbPathExistsError) {
      konsole.contentTargetSkipFlags.skip({ type: UPDATES, payload: {} });
      continue;
    }
    if (!dbPathExistsResult.exists) {
      konsole.contentTargetSkipFlags.skip({ type: UPDATES, payload: {} });
      continue;
    }

    const [gameUpdateDirEntries, readdirError] = await readdir(
      consoleDatabaseUpdateDirpath,
      { withFileTypes: true, encoding: "buffer" },
    );

    if (readdirError) {
      konsole.contentTargetSkipFlags.skip({ type: UPDATES, payload: {} });
      continue;
    }

    for (const gameUpdateDirEntry of gameUpdateDirEntries) {
      if (!gameUpdateDirEntry.isDirectory()) continue;

      const gameName = gameUpdateDirEntry.name.toString();
      const game = konsole.getGame(gameName);

      if (!game) continue;

      const gameUpdateDirpath = path.join(
        gameUpdateDirEntry.parentPath,
        gameName,
      );

      const [gameUpdateEntries, readdirError] = await readdir(
        gameUpdateDirpath,
        { withFileTypes: true, encoding: "buffer" },
      );

      if (readdirError) {
        konsole.contentTargetSkipFlags.skip({ type: UPDATES, payload: {} });
        continue;
      }

      for (const gameUpdateEntry of gameUpdateEntries) {
        if (gameUpdateEntry.isSymbolicLink()) continue;

        const fstype: RomFsType = gameUpdateEntry.isFile() ? FILE : DIR;
        const gameUpdateName = gameUpdateEntry.name.toString();

        const update = new Update(gameUpdateName, fstype);
        game.addUpdate(update);
      }
    }
  }
};

export default populateConsoleTitlesUsingUpdateDirectoryEntries;
