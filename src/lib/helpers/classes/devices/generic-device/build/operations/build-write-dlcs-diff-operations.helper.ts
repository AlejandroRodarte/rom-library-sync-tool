import GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { DLCS } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  LISTS,
} from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { WriteDlcsDiffOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/write-dlcs-diff-operation.interface.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";
import isDlcsConsoleName from "../../../../../typescript/guards/is-dlcs-console.name.helper.js";

const buildWriteDlcsDiffOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): WriteDlcsDiffOperation[] => {
  const ops: WriteDlcsDiffOperation[] = [];

  for (const [, konsole] of consoles) {
    if (!isDlcsConsoleName(konsole.name)) continue;

    if (!konsole.contentTargetSkipFlags.canProcess({ type: DLCS, payload: {} }))
      continue;

    const projectConsoleListDlcsFile = paths.getProjectContentTargetFilepath(
      LISTS,
      { type: DLCS, payload: { consoleName: konsole.name } },
    );
    const projectConsoleDiffDlcsFile = paths.getProjectContentTargetFilepath(
      DIFFS,
      { type: DLCS, payload: { consoleName: konsole.name } },
    );

    if (!projectConsoleListDlcsFile || !projectConsoleDiffDlcsFile) continue;

    ops.push({
      paths: {
        project: {
          [LISTS]: {
            file: projectConsoleListDlcsFile,
          },
          [DIFFS]: {
            file: projectConsoleDiffDlcsFile,
          },
        },
      },
      console: {
        name: konsole.name,
        games: {
          all: konsole.games,
          selected: konsole.selectedGames,
        },
      },
    });
  }

  return ops;
};

export default buildWriteDlcsDiffOperations;
