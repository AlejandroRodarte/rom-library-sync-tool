import GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { ES_DE_GAMELISTS } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  LISTS,
} from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { WriteEsDeGamelistsDiffOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/write-es-de-gamelists-diff-operation.interface.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";

const buildWriteEsDeGamelistsDiffOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): WriteEsDeGamelistsDiffOperation[] => {
  const ops: WriteEsDeGamelistsDiffOperation[] = [];

  for (const [, konsole] of consoles) {
    if (
      !konsole.contentTargetSkipFlags.canProcess({
        type: ES_DE_GAMELISTS,
        payload: {},
      })
    )
      continue;

    const projectConsoleEsDeGamelistListFilePath =
      paths.getProjectContentTargetFilepath(LISTS, {
        type: ES_DE_GAMELISTS,
        payload: { consoleName: konsole.name },
      });
    const projectConsoleEsDeGamelistDiffFilePath =
      paths.getProjectContentTargetFilepath(DIFFS, {
        type: ES_DE_GAMELISTS,
        payload: { consoleName: konsole.name },
      });

    if (
      !projectConsoleEsDeGamelistListFilePath ||
      !projectConsoleEsDeGamelistDiffFilePath
    )
      continue;

    ops.push({
      paths: {
        project: {
          [LISTS]: {
            file: projectConsoleEsDeGamelistListFilePath,
          },
          [DIFFS]: {
            file: projectConsoleEsDeGamelistDiffFilePath,
          },
        },
      },
      console: {
        name: konsole.name,
        gamelist: konsole.gamelist,
      },
    });
  }

  return ops;
};

export default buildWriteEsDeGamelistsDiffOperations;
