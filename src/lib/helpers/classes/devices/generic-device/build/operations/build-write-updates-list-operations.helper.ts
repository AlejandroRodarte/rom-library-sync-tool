import type GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { UPDATES } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import { LISTS } from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { WriteUpdatesListOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/write-updates-list-operation.interface.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";
import isUpdatesConsoleName from "../../../../../typescript/guards/is-updates-console.name.helper.js";

const buildWriteUpdatesListOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): WriteUpdatesListOperation[] => {
  const ops: WriteUpdatesListOperation[] = [];

  for (const [, konsole] of consoles) {
    if (!isUpdatesConsoleName(konsole.name)) continue;

    if (
      !konsole.contentTargetSkipFlags.canProcess({ type: UPDATES, payload: {} })
    )
      continue;

    const deviceConsoleUpdatesDir = paths.getContentTargetDirpath({
      type: UPDATES,
      payload: { consoleName: konsole.name },
    });

    const projectConsoleUpdatesFile = paths.getProjectContentTargetFilepath(
      LISTS,
      { type: UPDATES, payload: { consoleName: konsole.name } },
    );

    if (!deviceConsoleUpdatesDir || !projectConsoleUpdatesFile) continue;

    ops.push({
      paths: {
        device: {
          dir: deviceConsoleUpdatesDir,
        },
        project: {
          file: projectConsoleUpdatesFile,
        },
      },
      names: {
        console: konsole.name,
      },
    });
  }

  return ops;
};

export default buildWriteUpdatesListOperations;
