import GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { ES_DE_GAMELISTS } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  FAILED,
} from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { SyncEsDeGamelistsOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/sync-es-de-gamelists-operation.interface.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";

const buildSyncEsDeGamelistsOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): SyncEsDeGamelistsOperation[] => {
  const ops: SyncEsDeGamelistsOperation[] = [];

  for (const [, konsole] of consoles) {
    if (
      !konsole.contentTargetSkipFlags.canProcess({
        type: ES_DE_GAMELISTS,
        payload: {},
      })
    )
      continue;

    const projectConsoleEsDeGamelistDiffFilePath =
      paths.getProjectContentTargetFilepath(DIFFS, {
        type: ES_DE_GAMELISTS,
        payload: { consoleName: konsole.name },
      });
    const projectConsoleEsDeGamelistFailedFilePath =
      paths.getProjectContentTargetFilepath(FAILED, {
        type: ES_DE_GAMELISTS,
        payload: { consoleName: konsole.name },
      });
    const deviceConsoleEsDeGamelistFilePath = paths.getContentTargetFilepath({
      type: ES_DE_GAMELISTS,
      payload: { consoleName: konsole.name },
    });

    if (
      !projectConsoleEsDeGamelistDiffFilePath ||
      !projectConsoleEsDeGamelistFailedFilePath ||
      !deviceConsoleEsDeGamelistFilePath
    )
      continue;

    ops.push({
      paths: {
        project: {
          [DIFFS]: {
            file: projectConsoleEsDeGamelistDiffFilePath,
          },
          [FAILED]: {
            file: projectConsoleEsDeGamelistFailedFilePath,
          },
        },
        device: {
          file: deviceConsoleEsDeGamelistFilePath,
        },
      },
      console: {
        name: konsole.name,
      },
    });
  }

  return ops;
};

export default buildSyncEsDeGamelistsOperations;
