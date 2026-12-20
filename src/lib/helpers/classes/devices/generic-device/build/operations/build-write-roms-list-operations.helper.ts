import GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { ROMS } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import { LISTS } from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { WriteRomsListOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/write-roms-list-operation.interface.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";

const buildWriteRomsListOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): WriteRomsListOperation[] => {
  const ops: WriteRomsListOperation[] = [];

  for (const [, konsole] of consoles) {
    if (!konsole.contentTargetSkipFlags.canProcess({ type: ROMS, payload: {} }))
      continue;

    const deviceConsoleRomsDir = paths.getContentTargetDirpath({
      type: ROMS,
      payload: { consoleName: konsole.name },
    });
    const projectConsolesRomsFile = paths.getProjectContentTargetFilepath(
      LISTS,
      { type: ROMS, payload: { consoleName: konsole.name } },
    );

    if (!deviceConsoleRomsDir || !projectConsolesRomsFile) continue;

    ops.push({
      paths: {
        device: { dir: deviceConsoleRomsDir },
        project: { file: projectConsolesRomsFile },
      },
      names: { console: konsole.name },
    });
  }

  return ops;
};

export default buildWriteRomsListOperations;
