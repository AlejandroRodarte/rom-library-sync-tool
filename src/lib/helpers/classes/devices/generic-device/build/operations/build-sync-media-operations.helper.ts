import GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { MEDIA } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  FAILED,
} from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { SyncMediaOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/sync-media-operation.interface.js";
import databasePaths from "../../../../../../objects/database-paths.object.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";

const buildSyncMediaOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): SyncMediaOperation[] => {
  const ops: SyncMediaOperation[] = [];

  for (const [, konsole] of consoles) {
    for (const mediaName of konsole.mediaNames) {
      if (
        !konsole.contentTargetSkipFlags.canProcess({
          type: MEDIA,
          payload: { mediaName },
        })
      )
        continue;

      const projectConsoleMediaNameDiffFilePath =
        paths.getProjectContentTargetFilepath(DIFFS, {
          type: MEDIA,
          payload: { consoleName: konsole.name, mediaName },
        });
      const projectConsoleMediaNameFailedFilePath =
        paths.getProjectContentTargetFilepath(FAILED, {
          type: MEDIA,
          payload: { consoleName: konsole.name, mediaName },
        });
      const deviceConsoleMediaNameDirPath = paths.getContentTargetDirpath({
        type: MEDIA,
        payload: { consoleName: konsole.name, mediaName },
      });

      if (
        !projectConsoleMediaNameDiffFilePath ||
        !projectConsoleMediaNameFailedFilePath ||
        !deviceConsoleMediaNameDirPath
      )
        continue;

      const dbConsoleMediaNameDirPath =
        databasePaths.getConsoleMediaNamesDatabaseDirPath(
          konsole.name,
          mediaName,
        );

      ops.push({
        paths: {
          project: {
            [DIFFS]: {
              file: projectConsoleMediaNameDiffFilePath,
            },
            [FAILED]: {
              file: projectConsoleMediaNameFailedFilePath,
            },
          },
          device: {
            dir: deviceConsoleMediaNameDirPath,
          },
          db: {
            dir: dbConsoleMediaNameDirPath,
          },
        },
        console: {
          name: konsole.name,
        },
        media: {
          name: mediaName,
        },
      });
    }
  }

  return ops;
};

export default buildSyncMediaOperations;
