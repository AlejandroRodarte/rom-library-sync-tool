import GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { ROMS } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  FAILED,
} from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { SyncRomsOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/sync-roms-operation.interface.js";
import databasePaths from "../../../../../../objects/database-paths.object.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";

const buildSyncRomsOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): SyncRomsOperation[] => {
  const ops: SyncRomsOperation[] = [];

  for (const [, konsole] of consoles) {
    if (!konsole.contentTargetSkipFlags.canProcess({ type: ROMS, payload: {} }))
      continue;

    const projectConsoleDiffRomsFilePath =
      paths.getProjectContentTargetFilepath(DIFFS, {
        type: ROMS,
        payload: { consoleName: konsole.name },
      });
    const projectConsoleFailedRomsFilePath =
      paths.getProjectContentTargetFilepath(FAILED, {
        type: ROMS,
        payload: { consoleName: konsole.name },
      });
    const deviceConsoleDirPath = paths.getContentTargetDirpath({
      type: ROMS,
      payload: { consoleName: konsole.name },
    });

    if (
      !projectConsoleDiffRomsFilePath ||
      !projectConsoleFailedRomsFilePath ||
      !deviceConsoleDirPath
    )
      continue;

    const dbConsoleDirPath = databasePaths.getConsoleRomsDatabaseDirPath(
      konsole.name,
    );

    ops.push({
      paths: {
        project: {
          [DIFFS]: {
            file: projectConsoleDiffRomsFilePath,
          },
          [FAILED]: {
            file: projectConsoleFailedRomsFilePath,
          },
        },
        device: {
          dir: deviceConsoleDirPath,
        },
        db: {
          dir: dbConsoleDirPath,
        },
      },
      console: {
        name: konsole.name,
      },
    });
  }

  return ops;
};

export default buildSyncRomsOperations;
