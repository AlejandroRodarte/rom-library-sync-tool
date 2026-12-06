import Game from "../../../../../classes/entities/game.class.js";
import { DIR, FILE } from "../../../../../constants/fs/fs-types.constants.js";
import ALL_MEDIA_NAMES from "../../../../../constants/media/all-media-names.constant.js";
import { READ } from "../../../../../constants/rights/rights.constants.js";
import databasePaths from "../../../../../objects/database-paths.object.js";
import type { Consoles } from "../../../../../types/consoles/consoles.type.js";
import type { MediaEntry } from "../../../../../types/media/media-entry.type.js";
import buildBasenameAndExtensionFromFilename from "../../../../build/fs/build-basename-and-extension-from-filename.helper.js";
import dirExists from "../../../../extras/fs/dir-exists.helper.js";
import ls from "../../../../extras/fs/ls.helper.js";

const fsExtras = {
  ls,
  dirExists,
};

const populateConsoleTitlesUsingMediaDirectoryEntries = async (
  consoles: Consoles,
): Promise<void> => {
  for (const [, konsole] of consoles) {
    for (const mediaName of ALL_MEDIA_NAMES) {
      const dbPath = databasePaths.getConsoleMediaNamesDatabaseDirPath(
        konsole.name,
        mediaName,
      );

      const [dirExistsResult, dirExistsError] = await fsExtras.dirExists(
        dbPath,
        READ,
      );

      if (dirExistsError) {
        konsole.contentTargetSkipFlags.skipMediaName(mediaName);
        continue;
      }

      if (!dirExistsResult.exists) {
        konsole.contentTargetSkipFlags.skipMediaName(mediaName);
        continue;
      }

      const [lsEntries, lsError] = await fsExtras.ls(dbPath);

      if (lsError) {
        konsole.contentTargetSkipFlags.skipMediaName(mediaName);
        continue;
      }

      for (const lsEntry of lsEntries) {
        if (lsEntry.is.link) continue;

        const filename = lsEntry.name;
        const { basename, extension } =
          buildBasenameAndExtensionFromFilename(filename);
        if (extension === null) continue;

        const mediaEntryType: MediaEntry["type"] = lsEntry.is.file
          ? FILE
          : lsEntry.is.dir
            ? DIR
            : FILE;

        let newMediaEntry: MediaEntry;

        switch (mediaEntryType) {
          case FILE:
            newMediaEntry = { type: FILE, file: { type: extension } };
            break;
          case DIR:
            newMediaEntry = { type: DIR };
            break;
        }

        const game = konsole.getGame(basename);

        if (game) game.addMedia(mediaName, newMediaEntry);
        else {
          const game = new Game(basename, konsole.mediaNames);
          game.addMedia(mediaName, newMediaEntry);
          konsole.addGame(game);
        }
      }
    }
  }
};

export default populateConsoleTitlesUsingMediaDirectoryEntries;
