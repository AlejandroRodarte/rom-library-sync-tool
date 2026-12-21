import GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { DLCS } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  FAILED,
} from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { SyncDlcsOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/sync-dlcs-operation.interface.js";
import databasePaths from "../../../../../../objects/database-paths.object.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";
import isDlcsConsoleName from "../../../../../typescript/guards/is-dlcs-console.name.helper.js";

const buildSyncDlcsOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): SyncDlcsOperation[] => {
  const ops: SyncDlcsOperation[] = [];

  for (const [, konsole] of consoles) {
    if (!isDlcsConsoleName(konsole.name)) continue;
    if (!konsole.contentTargetSkipFlags.canProcess({ type: DLCS, payload: {} }))
      continue;

    const projectConsoleDiffDlcsFilePath =
      paths.getProjectContentTargetFilepath(DIFFS, {
        type: DLCS,
        payload: { consoleName: konsole.name },
      });
    const projectConsoleFailedDlcsFilePathb =
      paths.getProjectContentTargetFilepath(FAILED, {
        type: DLCS,
        payload: { consoleName: konsole.name },
      });
    const deviceConsoleDlcsDirPath = paths.getContentTargetDirpath({
      type: DLCS,
      payload: { consoleName: konsole.name },
    });

    if (
      !projectConsoleDiffDlcsFilePath ||
      !projectConsoleFailedDlcsFilePathb ||
      !deviceConsoleDlcsDirPath
    )
      continue;

    const dbConsoleDlcsDirPath = databasePaths.getConsoleDlcsDatabaseDirpath(
      konsole.name,
    );

    ops.push({
      paths: {
        project: {
          [DIFFS]: {
            file: projectConsoleDiffDlcsFilePath,
          },
          [FAILED]: {
            file: projectConsoleFailedDlcsFilePathb,
          },
        },
        device: {
          dir: deviceConsoleDlcsDirPath,
        },
        db: {
          dir: dbConsoleDlcsDirPath,
        },
      },
      console: {
        name: konsole.name,
      },
    });
  }

  return ops;
};

export default buildSyncDlcsOperations;
