import type GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { DLCS } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import { LISTS } from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { WriteDlcsListOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/write-dlcs-list-operation.interface.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";
import isDlcsConsoleName from "../../../../../typescript/guards/is-dlcs-console.name.helper.js";

const buildWriteDlcsListOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): WriteDlcsListOperation[] => {
  const ops: WriteDlcsListOperation[] = [];

  for (const [, konsole] of consoles) {
    if (!isDlcsConsoleName(konsole.name)) continue;

    if (!konsole.contentTargetSkipFlags.canProcess({ type: DLCS, payload: {} }))
      continue;

    const deviceConsoleDlcsDir = paths.getContentTargetDirpath({
      type: DLCS,
      payload: { consoleName: konsole.name },
    });

    const projectConsoleDlcsFile = paths.getProjectContentTargetFilepath(
      LISTS,
      { type: DLCS, payload: { consoleName: konsole.name } },
    );

    if (!deviceConsoleDlcsDir || !projectConsoleDlcsFile) continue;

    ops.push({
      paths: {
        device: {
          dir: deviceConsoleDlcsDir,
        },
        project: {
          file: projectConsoleDlcsFile,
        },
      },
      names: {
        console: konsole.name,
      },
    });
  }

  return ops;
};

export default buildWriteDlcsListOperations;
