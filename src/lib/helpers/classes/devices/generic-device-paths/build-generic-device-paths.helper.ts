import path from "node:path";
import type { Environment } from "../../../../interfaces/env/environment.interface.js";
import GenericDevicePaths from "../../../../classes/devices/generic-device-paths.class.js";
import { DEVICES_DIR_PATH } from "../../../../constants/paths.constants.js";
import {
  DIFFS,
  FAILED,
  LISTS,
  LOGS,
} from "../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import {
  DLCS,
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
  UPDATES,
} from "../../../../constants/content-targets/content-target-names.constants.js";
import DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY from "../../../../constants/devices/device-top-level-data-directory-name-to-device-output-file-suffix-dictionary.constant.js";
import type { ConsoleName } from "../../../../types/consoles/console-name.type.js";
import type { MediaName } from "../../../../types/media/media-name.type.js";

const buildGenericDevicePaths = (
  deviceName: string,
  deviceEnvData: Environment["device"]["data"][string],
  addWithConsoleNameToMediaNamesSetDictionaryFn: (
    genericDevicePaths: GenericDevicePaths,
    dictionary: ReadonlyMap<ConsoleName, ReadonlySet<MediaName>>,
  ) => void,
): GenericDevicePaths => {
  const projectBaseDirpath = path.join(DEVICES_DIR_PATH, deviceName);

  const projectLogsBaseDirpath = path.join(projectBaseDirpath, LOGS);

  const projectListsBaseDirpath = path.join(projectBaseDirpath, LISTS);
  const projectListsRomsBaseDirpath = path.join(projectListsBaseDirpath, ROMS);
  const projectListsMediaBaseDirpath = path.join(
    projectListsBaseDirpath,
    MEDIA,
  );
  const projectListsEsDeGamelistsBaseDirpath = path.join(
    projectListsBaseDirpath,
    ES_DE_GAMELISTS,
  );
  const projectListsUpdatesBaseDirpath = path.join(
    projectListsBaseDirpath,
    UPDATES,
  );
  const projectListsDlcsBaseDirpath = path.join(projectListsBaseDirpath, DLCS);

  const projectDiffsBaseDirpath = path.join(projectBaseDirpath, DIFFS);
  const projectDiffsRomsBaseDirpath = path.join(projectDiffsBaseDirpath, ROMS);
  const projectDiffsMediaBaseDirpath = path.join(
    projectDiffsBaseDirpath,
    MEDIA,
  );
  const projectDiffsEsDeGamelistsBaseDirpath = path.join(
    projectDiffsBaseDirpath,
    ES_DE_GAMELISTS,
  );
  const projectDiffsUpdatesBaseDirpath = path.join(
    projectDiffsBaseDirpath,
    UPDATES,
  );
  const projectDiffsDlcsBaseDirpath = path.join(projectDiffsBaseDirpath, DLCS);

  const projectFailedBaseDirpath = path.join(projectBaseDirpath, FAILED);
  const projectFailedRomsBaseDirpath = path.join(
    projectFailedBaseDirpath,
    ROMS,
  );
  const projectFailedMediaBaseDirpath = path.join(
    projectFailedBaseDirpath,
    MEDIA,
  );
  const projectFailedEsDeGamelistsBaseDirpath = path.join(
    projectFailedBaseDirpath,
    ES_DE_GAMELISTS,
  );
  const projectFailedUpdatesBaseDirpath = path.join(
    projectFailedBaseDirpath,
    UPDATES,
  );
  const projectFailedDlcsBaseDirpath = path.join(
    projectFailedBaseDirpath,
    DLCS,
  );

  const projectSyncedFilepath = path.join(projectBaseDirpath, "synced");

  const projectLogsDuplicatesFilepath = path.join(
    projectLogsBaseDirpath,
    `duplicates.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[LOGS]}.txt`,
  );
  const projectLogsScrappedFilepath = path.join(
    projectLogsBaseDirpath,
    `scrapped.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[LOGS]}.txt`,
  );

  const genericDevicePaths = new GenericDevicePaths({
    dirs: {
      project: {
        base: projectBaseDirpath,
        [LOGS]: {
          base: projectLogsBaseDirpath,
        },
        [LISTS]: {
          base: projectListsBaseDirpath,
          "content-targets": {
            [ROMS]: {
              base: projectListsRomsBaseDirpath,
            },
            [MEDIA]: {
              base: projectListsMediaBaseDirpath,
            },
            [ES_DE_GAMELISTS]: {
              base: projectListsEsDeGamelistsBaseDirpath,
            },
            [UPDATES]: {
              base: projectListsUpdatesBaseDirpath,
            },
            [DLCS]: {
              base: projectListsDlcsBaseDirpath,
            },
          },
        },
        [DIFFS]: {
          base: projectDiffsBaseDirpath,
          "content-targets": {
            [ROMS]: {
              base: projectDiffsRomsBaseDirpath,
            },
            [MEDIA]: {
              base: projectDiffsMediaBaseDirpath,
            },
            [ES_DE_GAMELISTS]: {
              base: projectDiffsEsDeGamelistsBaseDirpath,
            },
            [UPDATES]: {
              base: projectDiffsUpdatesBaseDirpath,
            },
            [DLCS]: {
              base: projectDiffsDlcsBaseDirpath,
            },
          },
        },
        [FAILED]: {
          base: projectFailedBaseDirpath,
          "content-targets": {
            [ROMS]: {
              base: projectFailedRomsBaseDirpath,
            },
            [MEDIA]: {
              base: projectFailedMediaBaseDirpath,
            },
            [ES_DE_GAMELISTS]: {
              base: projectFailedEsDeGamelistsBaseDirpath,
            },
            [UPDATES]: {
              base: projectFailedUpdatesBaseDirpath,
            },
            [DLCS]: {
              base: projectFailedDlcsBaseDirpath,
            },
          },
        },
      },
      "content-targets": {
        [ROMS]: {
          base: deviceEnvData.generic["content-targets"].paths[ROMS],
        },
        [MEDIA]: {
          base: deviceEnvData.generic["content-targets"].paths[MEDIA],
        },
        [ES_DE_GAMELISTS]: {
          base: deviceEnvData.generic["content-targets"].paths[ES_DE_GAMELISTS],
        },
        [UPDATES]: {
          base: deviceEnvData.generic["content-targets"].paths[UPDATES],
        },
        [DLCS]: {
          base: deviceEnvData.generic["content-targets"].paths[DLCS],
        },
      },
    },
    files: {
      project: {
        synced: projectSyncedFilepath,
        logs: {
          duplicates: projectLogsDuplicatesFilepath,
          scrapped: projectLogsScrappedFilepath,
        },
      },
    },
  });

  const consoleNametoMediaNamesSetDictionary: Map<
    ConsoleName,
    ReadonlySet<MediaName>
  > = new Map();

  for (const [consoleName, consoleEnvData] of deviceEnvData.generic.consoles
    .data)
    consoleNametoMediaNamesSetDictionary.set(
      consoleName,
      consoleEnvData["content-targets"][MEDIA].names,
    );

  addWithConsoleNameToMediaNamesSetDictionaryFn(
    genericDevicePaths,
    consoleNametoMediaNamesSetDictionary,
  );

  return genericDevicePaths;
};

export default buildGenericDevicePaths;
