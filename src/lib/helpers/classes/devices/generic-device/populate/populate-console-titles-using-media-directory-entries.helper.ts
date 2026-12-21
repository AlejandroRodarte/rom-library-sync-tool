import Game from "../../../../../classes/entities/game.class.js";
import { MEDIA } from "../../../../../constants/content-targets/content-target-names.constants.js";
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
        konsole.contentTargetSkipFlags.skip({
          type: MEDIA,
          payload: { mediaName },
        });
        continue;
      }

      if (!dirExistsResult.exists) {
        konsole.contentTargetSkipFlags.skip({
          type: MEDIA,
          payload: { mediaName },
        });
        continue;
      }

      const [lsEntries, lsError] = await fsExtras.ls(dbPath);

      if (lsError) {
        konsole.contentTargetSkipFlags.skip({
          type: MEDIA,
          payload: { mediaName },
        });
        continue;
      }

      for (const lsEntry of lsEntries) {
        if (lsEntry.is.link) continue;

        const filename = lsEntry.name;
        const mediaEntryType: MediaEntry["type"] = lsEntry.is.file ? FILE : DIR;

        let basename: string;
        let extension: string | null = null;
        let newMediaEntry: MediaEntry;

        switch (mediaEntryType) {
          case FILE: {
            const buildResult = buildBasenameAndExtensionFromFilename(filename);
            basename = buildResult.basename;
            extension = buildResult.extension;
            if (extension === null) continue;
            newMediaEntry = { type: FILE, file: { type: extension } };
            break;
          }
          case DIR: {
            basename = filename;
            extension = null;
            newMediaEntry = { type: DIR };
          }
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
