import GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { MEDIA } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  LISTS,
} from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { WriteMediaNameDiffOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/write-media-name-diff-operation.interface.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";

const buildWriteMediaNameDiffOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): WriteMediaNameDiffOperation[] => {
  const ops: WriteMediaNameDiffOperation[] = [];

  for (const [, konsole] of consoles) {
    for (const mediaName of konsole.mediaNames) {
      if (
        !konsole.contentTargetSkipFlags.canProcess({
          type: MEDIA,
          payload: { mediaName },
        })
      )
        continue;

      const projectConsoleMediaNameListFilePath =
        paths.getProjectContentTargetFilepath(LISTS, {
          type: MEDIA,
          payload: { consoleName: konsole.name, mediaName },
        });
      const projectConsoleMediaNameDiffFilePath =
        paths.getProjectContentTargetFilepath(DIFFS, {
          type: MEDIA,
          payload: { consoleName: konsole.name, mediaName },
        });

      if (
        !projectConsoleMediaNameListFilePath ||
        !projectConsoleMediaNameDiffFilePath
      )
        continue;

      ops.push({
        paths: {
          project: {
            [LISTS]: {
              file: projectConsoleMediaNameListFilePath,
            },
            [DIFFS]: {
              file: projectConsoleMediaNameDiffFilePath,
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
        media: {
          name: mediaName,
        },
      });
    }
  }

  return ops;
};

export default buildWriteMediaNameDiffOperations;
