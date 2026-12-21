import GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { ES_DE_GAMELISTS } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import { LISTS } from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { WriteEsDeGamelistsListOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/write-es-de-gamelists-list-operation.interface.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";

const buildWriteEsDeGamelistsListOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): WriteEsDeGamelistsListOperation[] => {
  const ops: WriteEsDeGamelistsListOperation[] = [];

  for (const [, konsole] of consoles) {
    if (
      !konsole.contentTargetSkipFlags.canProcess({
        type: ES_DE_GAMELISTS,
        payload: {},
      })
    )
      continue;

    const deviceConsoleGamelistFile = paths.getContentTargetFilepath({
      type: ES_DE_GAMELISTS,
      payload: { consoleName: konsole.name },
    });
    const projectConsoleGamelistFile = paths.getProjectContentTargetFilepath(
      LISTS,
      { type: ES_DE_GAMELISTS, payload: { consoleName: konsole.name } },
    );

    if (!projectConsoleGamelistFile || !deviceConsoleGamelistFile) continue;

    ops.push({
      paths: {
        device: {
          file: deviceConsoleGamelistFile,
        },

        project: {
          file: projectConsoleGamelistFile,
        },
      },
      names: {
        console: konsole.name,
      },
    });
  }

  return ops;
};

export default buildWriteEsDeGamelistsListOperations;
