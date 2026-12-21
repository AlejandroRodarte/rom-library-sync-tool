import path from "node:path";
import { READ } from "../../../../../constants/rights/rights.constants.js";
import databasePaths from "../../../../../objects/database-paths.object.js";
import type { Consoles } from "../../../../../types/consoles/consoles.type.js";
import dirExists from "../../../../extras/fs/dir-exists.helper.js";
import readdir from "../../../../wrappers/modules/fs/readdir.helper.js";
import type { RomFsType } from "../../../../../types/roms/rom-fs-type.type.js";
import { DIR, FILE } from "../../../../../constants/fs/fs-types.constants.js";
import isDlcsConsoleName from "../../../../typescript/guards/is-dlcs-console.name.helper.js";
import { DLCS } from "../../../../../constants/content-targets/content-target-names.constants.js";
import Dlc from "../../../../../classes/entities/dlc.class.js";

const populateConsoleTitlesUsingDlcDirectoryEntries = async (
  consoles: Consoles,
): Promise<void> => {
  for (const [consoleName, konsole] of consoles) {
    if (!isDlcsConsoleName(consoleName)) continue;

    const consoleDatabaseDlcDirpath =
      databasePaths.getConsoleDlcsDatabaseDirpath(consoleName);

    const [dbPathExistsResult, dbPathExistsError] = await dirExists(
      consoleDatabaseDlcDirpath,
      READ,
    );

    if (dbPathExistsError) {
      konsole.contentTargetSkipFlags.skip({ type: DLCS, payload: {} });
      continue;
    }
    if (!dbPathExistsResult.exists) {
      konsole.contentTargetSkipFlags.skip({ type: DLCS, payload: {} });
      continue;
    }

    const [gameDlcDirEntries, readdirError] = await readdir(
      consoleDatabaseDlcDirpath,
      { withFileTypes: true, encoding: "buffer" },
    );

    if (readdirError) {
      konsole.contentTargetSkipFlags.skip({ type: DLCS, payload: {} });
      continue;
    }

    for (const gameDlcDirEntry of gameDlcDirEntries) {
      if (!gameDlcDirEntry.isDirectory()) continue;

      const gameName = gameDlcDirEntry.name.toString();
      const game = konsole.getGame(gameName);

      if (!game) continue;

      const gameDlcDirpath = path.join(gameDlcDirEntry.parentPath, gameName);

      const [gameDlcEntries, readdirError] = await readdir(gameDlcDirpath, {
        withFileTypes: true,
        encoding: "buffer",
      });

      if (readdirError) {
        konsole.contentTargetSkipFlags.skip({ type: DLCS, payload: {} });
        continue;
      }

      for (const gameDlcEntry of gameDlcEntries) {
        if (gameDlcEntry.isSymbolicLink()) continue;

        const fstype: RomFsType = gameDlcEntry.isFile() ? FILE : DIR;
        const gameDlcName = gameDlcEntry.name.toString();

        const dlc = new Dlc(gameDlcName, fstype);
        game.addDlc(dlc);
      }
    }
  }
};

export default populateConsoleTitlesUsingDlcDirectoryEntries;
