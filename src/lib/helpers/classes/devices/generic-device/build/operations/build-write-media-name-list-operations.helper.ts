import GenericDevicePaths from "../../../../../../classes/devices/generic-device-paths.class.js";
import { MEDIA } from "../../../../../../constants/content-targets/content-target-names.constants.js";
import { LISTS } from "../../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { WriteMediaNameListOperation } from "../../../../../../interfaces/classes/devices/generic-device/operations/write-media-name-list-operation.interface.js";
import type { Consoles } from "../../../../../../types/consoles/consoles.type.js";

const buildWriteMediaNameListOperations = (
  paths: GenericDevicePaths,
  consoles: Consoles,
): WriteMediaNameListOperation[] => {
  const ops: WriteMediaNameListOperation[] = [];

  for (const [, konsole] of consoles) {
    for (const mediaName of konsole.mediaNames) {
      if (
        !konsole.contentTargetSkipFlags.canProcess({
          type: MEDIA,
          payload: { mediaName },
        })
      )
        continue;

      const deviceConsoleMediaNameDir = paths.getContentTargetDirpath({
        type: MEDIA,
        payload: { consoleName: konsole.name, mediaName },
      });
      const projectConsoleMediaNameFile = paths.getProjectContentTargetFilepath(
        LISTS,
        { type: MEDIA, payload: { consoleName: konsole.name, mediaName } },
      );

      if (!deviceConsoleMediaNameDir || !projectConsoleMediaNameFile) continue;

      ops.push({
        paths: {
          device: { dir: deviceConsoleMediaNameDir },
          project: { file: projectConsoleMediaNameFile },
        },
        names: { console: konsole.name, media: mediaName },
      });
    }
  }

  return ops;
};

export default buildWriteMediaNameListOperations;
