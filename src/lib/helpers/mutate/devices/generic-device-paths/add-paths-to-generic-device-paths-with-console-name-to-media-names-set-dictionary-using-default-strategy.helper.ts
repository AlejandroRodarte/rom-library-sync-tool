import path from "node:path";
import type GenericDevicePaths from "../../../../classes/devices/generic-device-paths.class.js";
import type { ConsoleName } from "../../../../types/consoles/console-name.type.js";
import type { MediaName } from "../../../../types/media/media-name.type.js";
import { NINTENDO_WII_U } from "../../../../constants/consoles/console-names.constants.js";
import {
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
} from "../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  FAILED,
  LISTS,
} from "../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY from "../../../../constants/devices/device-top-level-data-directory-name-to-device-output-file-suffix-dictionary.constant.js";

const addPathsToGenericDevicePathsWithConsoleNameToMediaNamesSetDictionaryUsingDefaultStrategy =
  (
    genericDevicePaths: GenericDevicePaths,
    dictionary: ReadonlyMap<ConsoleName, ReadonlySet<MediaName>>,
  ): void => {
    const projectListsRomsBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(LISTS, {
        type: ROMS,
        payload: {},
      });
    const projectDiffsRomsBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(DIFFS, {
        type: ROMS,
        payload: {},
      });
    const projectFailedRomsBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(FAILED, {
        type: ROMS,
        payload: {},
      });
    const projectListsMediaBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(LISTS, {
        type: MEDIA,
        payload: { mediaName: "base" },
      });
    const projectDiffsMediaBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(DIFFS, {
        type: MEDIA,
        payload: { mediaName: "base" },
      });
    const projectFailedMediaBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(FAILED, {
        type: MEDIA,
        payload: { mediaName: "base" },
      });
    const projectListsEsDeGamelistsBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(LISTS, {
        type: ES_DE_GAMELISTS,
        payload: {},
      });
    const projectDiffsEsDeGamediffsBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(DIFFS, {
        type: ES_DE_GAMELISTS,
        payload: {},
      });
    const projectFailedEsDeGamefailedBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(FAILED, {
        type: ES_DE_GAMELISTS,
        payload: {},
      });

    const contentTargetRomsBaseDirpath =
      genericDevicePaths.getContentTargetDirpath({
        type: ROMS,
        payload: { consoleName: "base" },
      });
    const contentTargetMediaBaseDirpath =
      genericDevicePaths.getContentTargetDirpath({
        type: MEDIA,
        payload: { consoleName: "base", mediaName: null },
      });
    const contentTargetEsDeGamelistBaseDirpath =
      genericDevicePaths.getContentTargetDirpath({
        type: ES_DE_GAMELISTS,
        payload: { consoleName: "base" },
      });

    if (
      !projectListsRomsBaseDirpath ||
      !projectDiffsRomsBaseDirpath ||
      !projectFailedRomsBaseDirpath ||
      !projectListsMediaBaseDirpath ||
      !projectDiffsMediaBaseDirpath ||
      !projectFailedMediaBaseDirpath ||
      !projectListsEsDeGamelistsBaseDirpath ||
      !projectDiffsEsDeGamediffsBaseDirpath ||
      !projectFailedEsDeGamefailedBaseDirpath ||
      !contentTargetRomsBaseDirpath ||
      !contentTargetMediaBaseDirpath ||
      !contentTargetEsDeGamelistBaseDirpath
    )
      return;

    const allMediaNames: ReadonlySet<MediaName> = dictionary
      .values()
      .reduce<Set<MediaName>>((pv, cv) => {
        for (const mediaName of cv) pv.add(mediaName);
        return pv;
      }, new Set());

    for (const mediaName of allMediaNames) {
      genericDevicePaths.addProjectMediaNameDirpath(
        LISTS,
        mediaName,
        path.join(projectListsMediaBaseDirpath, mediaName),
      );
      genericDevicePaths.addProjectMediaNameDirpath(
        DIFFS,
        mediaName,
        path.join(projectDiffsMediaBaseDirpath, mediaName),
      );
      genericDevicePaths.addProjectMediaNameDirpath(
        FAILED,
        mediaName,
        path.join(projectFailedMediaBaseDirpath, mediaName),
      );
    }

    for (const [consoleName, mediaNames] of dictionary) {
      genericDevicePaths.addProjectRomsConsoleFilepath(
        LISTS,
        consoleName,
        path.join(
          projectListsRomsBaseDirpath,
          `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[LISTS]}.txt`,
        ),
      );
      genericDevicePaths.addProjectRomsConsoleFilepath(
        DIFFS,
        consoleName,
        path.join(
          projectDiffsRomsBaseDirpath,
          `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[DIFFS]}.txt`,
        ),
      );
      genericDevicePaths.addProjectRomsConsoleFilepath(
        FAILED,
        consoleName,
        path.join(
          projectFailedRomsBaseDirpath,
          `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[FAILED]}.txt`,
        ),
      );

      for (const mediaName of mediaNames) {
        genericDevicePaths.addProjectMediaConsoleMediaNameFilepath(
          LISTS,
          consoleName,
          mediaName,
          path.join(
            projectListsMediaBaseDirpath,
            mediaName,
            `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[LISTS]}.txt`,
          ),
        );
        genericDevicePaths.addProjectMediaConsoleMediaNameFilepath(
          DIFFS,
          consoleName,
          mediaName,
          path.join(
            projectDiffsMediaBaseDirpath,
            mediaName,
            `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[DIFFS]}.txt`,
          ),
        );
        genericDevicePaths.addProjectMediaConsoleMediaNameFilepath(
          FAILED,
          consoleName,
          mediaName,
          path.join(
            projectFailedMediaBaseDirpath,
            mediaName,
            `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[FAILED]}.txt`,
          ),
        );
      }

      genericDevicePaths.addProjectEsDeGamelistsConsoleFilepath(
        LISTS,
        consoleName,
        path.join(
          projectListsEsDeGamelistsBaseDirpath,
          `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[LISTS]}.xml`,
        ),
      );
      genericDevicePaths.addProjectEsDeGamelistsConsoleFilepath(
        DIFFS,
        consoleName,
        path.join(
          projectDiffsEsDeGamediffsBaseDirpath,
          `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[DIFFS]}.xml`,
        ),
      );
      genericDevicePaths.addProjectEsDeGamelistsConsoleFilepath(
        FAILED,
        consoleName,
        path.join(
          projectFailedEsDeGamefailedBaseDirpath,
          `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[FAILED]}.xml`,
        ),
      );

      let romsContentTargetDirpath: string;
      switch (consoleName) {
        case NINTENDO_WII_U:
          romsContentTargetDirpath = path.join(
            contentTargetRomsBaseDirpath,
            consoleName,
            "roms",
          );
          break;
        default:
          romsContentTargetDirpath = path.join(
            contentTargetRomsBaseDirpath,
            consoleName,
          );
          break;
      }

      genericDevicePaths.addContentTargetsConsoleDirpath(
        ROMS,
        consoleName,
        romsContentTargetDirpath,
      );
      genericDevicePaths.addContentTargetsConsoleDirpath(
        MEDIA,
        consoleName,
        path.join(contentTargetMediaBaseDirpath, consoleName),
      );
      genericDevicePaths.addContentTargetsConsoleDirpath(
        ES_DE_GAMELISTS,
        consoleName,
        path.join(contentTargetEsDeGamelistBaseDirpath, consoleName),
      );

      for (const mediaName of mediaNames)
        genericDevicePaths.addContentTargetsMediaConsoleMediaNameDirpath(
          consoleName,
          mediaName,
          path.join(contentTargetMediaBaseDirpath, consoleName, mediaName),
        );

      genericDevicePaths.addContentTargetsEsDeGamelistsConsoleFilepath(
        consoleName,
        path.join(
          contentTargetEsDeGamelistBaseDirpath,
          consoleName,
          "gamelist.xml",
        ),
      );
    }
  };

export default addPathsToGenericDevicePathsWithConsoleNameToMediaNamesSetDictionaryUsingDefaultStrategy;
