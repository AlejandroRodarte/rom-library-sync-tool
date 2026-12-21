import GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { ROMS } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  LISTS,
} from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { WriteRomsDiffOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/write-roms-diff-operation.interface.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";

const buildWriteRomsDiffOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): WriteRomsDiffOperation[] => {
  const ops: WriteRomsDiffOperation[] = [];

  for (const [, konsole] of consoles) {
    if (!konsole.contentTargetSkipFlags.canProcess({ type: ROMS, payload: {} }))
      continue;

    const projectConsoleListRomsFile = paths.getProjectContentTargetFilepath(
      LISTS,
      { type: ROMS, payload: { consoleName: konsole.name } },
    );
    const projectConsoleDiffRomsFile = paths.getProjectContentTargetFilepath(
      DIFFS,
      { type: ROMS, payload: { consoleName: konsole.name } },
    );

    if (!projectConsoleListRomsFile || !projectConsoleDiffRomsFile) continue;

    ops.push({
      paths: {
        project: {
          [LISTS]: {
            file: projectConsoleListRomsFile,
          },
          [DIFFS]: {
            file: projectConsoleDiffRomsFile,
          },
        },
      },
      console: {
        name: konsole.name,
        roms: {
          all: konsole.roms,
        },
        games: {
          selected: konsole.selectedGames,
        },
      },
    });
  }

  return ops;
};

export default buildWriteRomsDiffOperations;
