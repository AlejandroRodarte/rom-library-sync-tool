import GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { UPDATES } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  FAILED,
} from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { SyncUpdatesOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/sync-updates-operation.interface.js";
import databasePaths from "../../../../../../objects/database-paths.object.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";
import isUpdatesConsoleName from "../../../../../typescript/guards/is-updates-console.name.helper.js";

const buildSyncUpdatesOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): SyncUpdatesOperation[] => {
  const ops: SyncUpdatesOperation[] = [];

  for (const [, konsole] of consoles) {
    if (!isUpdatesConsoleName(konsole.name)) continue;
    if (
      !konsole.contentTargetSkipFlags.canProcess({ type: UPDATES, payload: {} })
    )
      continue;

    const projectConsoleDiffUpdatesFilePath =
      paths.getProjectContentTargetFilepath(DIFFS, {
        type: UPDATES,
        payload: { consoleName: konsole.name },
      });
    const projectConsoleFailedUpdatesFilePath =
      paths.getProjectContentTargetFilepath(FAILED, {
        type: UPDATES,
        payload: { consoleName: konsole.name },
      });
    const deviceConsoleUpdatesDirPath = paths.getContentTargetDirpath({
      type: UPDATES,
      payload: { consoleName: konsole.name },
    });

    if (
      !projectConsoleDiffUpdatesFilePath ||
      !projectConsoleFailedUpdatesFilePath ||
      !deviceConsoleUpdatesDirPath
    )
      continue;

    const dbConsoleUpdatesDirPath =
      databasePaths.getConsoleUpdatesDatabaseDirpath(konsole.name);

    ops.push({
      paths: {
        project: {
          [DIFFS]: {
            file: projectConsoleDiffUpdatesFilePath,
          },
          [FAILED]: {
            file: projectConsoleFailedUpdatesFilePath,
          },
        },
        device: {
          dir: deviceConsoleUpdatesDirPath,
        },
        db: {
          dir: dbConsoleUpdatesDirPath,
        },
      },
      console: {
        name: konsole.name,
      },
    });
  }

  return ops;
};

export default buildSyncUpdatesOperations;
