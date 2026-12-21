import GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { UPDATES } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  LISTS,
} from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { WriteUpdatesDiffOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/write-updates-diff-operation.interface.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";
import isUpdatesConsoleName from "../../../../../typescript/guards/is-updates-console.name.helper.js";

const buildWriteUpdatesDiffOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): WriteUpdatesDiffOperation[] => {
  const ops: WriteUpdatesDiffOperation[] = [];

  for (const [, konsole] of consoles) {
    if (!isUpdatesConsoleName(konsole.name)) continue;

    if (
      !konsole.contentTargetSkipFlags.canProcess({ type: UPDATES, payload: {} })
    )
      continue;

    const projectConsoleListUpdatesFile = paths.getProjectContentTargetFilepath(
      LISTS,
      { type: UPDATES, payload: { consoleName: konsole.name } },
    );
    const projectConsoleDiffUpdatesFile = paths.getProjectContentTargetFilepath(
      DIFFS,
      { type: UPDATES, payload: { consoleName: konsole.name } },
    );

    if (!projectConsoleListUpdatesFile || !projectConsoleDiffUpdatesFile)
      continue;

    ops.push({
      paths: {
        project: {
          [LISTS]: {
            file: projectConsoleListUpdatesFile,
          },
          [DIFFS]: {
            file: projectConsoleDiffUpdatesFile,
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

export default buildWriteUpdatesDiffOperations;
