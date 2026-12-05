import Rom from "../../../../../classes/entities/rom.class.js";
import {
  FOLDER,
  GAME,
} from "../../../../../constants/es-de-gamelists/es-de-gamelist-item-types.constants.js";
import { DIR, FILE } from "../../../../../constants/fs/fs-types.constants.js";
import { READ } from "../../../../../constants/rights/rights.constants.js";
import {
  ES_DE_GAMELIST_NAME,
  ROM_FILENAME,
} from "../../../../../constants/titles/title-name-build-strategies.constants.js";
import databasePaths from "../../../../../objects/database-paths.object.js";
import logger from "../../../../../objects/logger.object.js";
import type { Consoles } from "../../../../../types/consoles/consoles.type.js";
import type { TitleNameBuildStrategy } from "../../../../../types/titles/title-name-build-strategy.type.js";
import buildBasenameAndExtensionFromFilename from "../../../../build/fs/build-basename-and-extension-from-filename.helper.js";
import dirExists from "../../../../extras/fs/dir-exists.helper.js";
import readdir from "../../../../wrappers/modules/fs/readdir.helper.js";

const fsExtras = {
  dirExists,
};

const populateConsoleTitlesUsingRomDirectoryEntries = async (
  consoles: Consoles,
  titleNameBuildStrategy: TitleNameBuildStrategy,
): Promise<void> => {
  for (const [consoleName, konsole] of consoles) {
    const consoleDatabaseRomDirPath =
      databasePaths.getConsoleRomsDatabaseDirPath(consoleName);

    const [dbPathExistsResult, dbPathExistsError] = await fsExtras.dirExists(
      consoleDatabaseRomDirPath,
      READ,
    );

    if (dbPathExistsError) {
      konsole.contentTargetSkipFlags.skipAllContentTargets();
      continue;
    }

    if (!dbPathExistsResult.exists) {
      konsole.contentTargetSkipFlags.skipAllContentTargets();
      continue;
    }

    const [entries, readdirError] = await readdir(consoleDatabaseRomDirPath, {
      withFileTypes: true,
      encoding: "buffer",
    });

    if (readdirError) {
      konsole.contentTargetSkipFlags.skipAllContentTargets();
      continue;
    }

    const filteredEntries = entries.filter(
      (e) =>
        e.name.toString() !== "systeminfo.txt" &&
        e.name.toString() !== "metadata.txt",
    );

    for (const entry of filteredEntries) {
      if (entry.isSymbolicLink()) {
        logger.warn(
          `Entry ${entry.name} is a symlink, which is not a valid ROM file type. Skipping entry.`,
        );
        continue;
      }

      const filename = entry.name.toString();
      const fstype = entry.isFile() ? FILE : DIR;

      const rom = konsole.roms.get(filename);

      if (rom) rom.markAsExistingInFilesystem();
      else {
        const { basename } = buildBasenameAndExtensionFromFilename(filename);

        const basenameWithoutLabels = basename.split("(").at(0)?.trim();
        if (!basenameWithoutLabels) continue;

        let titleName: string;
        switch (titleNameBuildStrategy) {
          case ES_DE_GAMELIST_NAME: {
            const esDeGamelistName = konsole.getEsDeGamelistItem(
              `./${filename}`,
              fstype === FILE ? GAME : FOLDER,
            );
            if (
              esDeGamelistName &&
              esDeGamelistName.name &&
              esDeGamelistName !== basename
            )
              titleName = esDeGamelistName.name;
            else titleName = basenameWithoutLabels;
            break;
          }
          case ROM_FILENAME: {
            titleName = basenameWithoutLabels;
            break;
          }
        }

        const rom = new Rom(filename, fstype, titleName);
        rom.markAsExistingInFilesystem();
        konsole.addRom(rom);
      }
    }
  }
};

export default populateConsoleTitlesUsingRomDirectoryEntries;
