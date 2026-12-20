import path from "node:path";
import type GenericDevicePaths from "../../../../classes/devices/generic-device-paths.class.js";
import type { ConsoleName } from "../../../../types/consoles/console-name.type.js";
import type { MediaName } from "../../../../types/media/media-name.type.js";
import { NINTENDO_WII_U } from "../../../../constants/consoles/console-names.constants.js";
import {
  DLCS,
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
  UPDATES,
} from "../../../../constants/content-targets/content-target-names.constants.js";
import {
  DIFFS,
  FAILED,
  LISTS,
} from "../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY from "../../../../constants/devices/device-top-level-data-directory-name-to-device-output-file-suffix-dictionary.constant.js";
import isUpdatesConsoleName from "../../../typescript/guards/is-updates-console.name.helper.js";
import isDlcsConsoleName from "../../../typescript/guards/is-dlcs-console.name.helper.js";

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
    const projectListsUpdatesBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(LISTS, {
        type: UPDATES,
        payload: {},
      });
    const projectDiffsUpdatesBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(DIFFS, {
        type: UPDATES,
        payload: {},
      });
    const projectFailedUpdatesBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(FAILED, {
        type: UPDATES,
        payload: {},
      });
    const projectListsDlcsBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(LISTS, {
        type: DLCS,
        payload: {},
      });
    const projectDiffsDlcsBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(DIFFS, {
        type: DLCS,
        payload: {},
      });
    const projectFailedDlcsBaseDirpath =
      genericDevicePaths.getProjectContentTargetDirpath(FAILED, {
        type: DLCS,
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
    const contentTargetEsDeGamelistsBaseDirpath =
      genericDevicePaths.getContentTargetDirpath({
        type: ES_DE_GAMELISTS,
        payload: { consoleName: "base" },
      });
    const contentTargetUpdatesBaseDirpath =
      genericDevicePaths.getContentTargetDirpath({
        type: UPDATES,
        payload: { consoleName: "base" },
      });
    const contentTargetDlcsBaseDirpath =
      genericDevicePaths.getContentTargetDirpath({
        type: DLCS,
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
      !projectListsUpdatesBaseDirpath ||
      !projectDiffsUpdatesBaseDirpath ||
      !projectFailedUpdatesBaseDirpath ||
      !projectListsDlcsBaseDirpath ||
      !projectDiffsDlcsBaseDirpath ||
      !projectFailedDlcsBaseDirpath ||
      !contentTargetRomsBaseDirpath ||
      !contentTargetMediaBaseDirpath ||
      !contentTargetEsDeGamelistsBaseDirpath ||
      !contentTargetUpdatesBaseDirpath ||
      !contentTargetDlcsBaseDirpath
    )
      return;

    const allMediaNames: ReadonlySet<MediaName> = dictionary
      .values()
      .reduce<Set<MediaName>>((pv, cv) => {
        for (const mediaName of cv) pv.add(mediaName);
        return pv;
      }, new Set());

    for (const mediaName of allMediaNames) {
      genericDevicePaths.addProjectContentTargetDirpath(
        LISTS,
        { type: MEDIA, payload: { mediaName } },
        path.join(projectListsMediaBaseDirpath, mediaName),
      );
      genericDevicePaths.addProjectContentTargetDirpath(
        DIFFS,
        { type: MEDIA, payload: { mediaName } },
        path.join(projectDiffsMediaBaseDirpath, mediaName),
      );
      genericDevicePaths.addProjectContentTargetDirpath(
        FAILED,
        { type: MEDIA, payload: { mediaName } },
        path.join(projectFailedMediaBaseDirpath, mediaName),
      );
    }

    for (const [consoleName, mediaNames] of dictionary) {
      genericDevicePaths.addProjectContentTargetFilepath(
        LISTS,
        { type: ROMS, payload: { consoleName } },
        path.join(
          projectListsRomsBaseDirpath,
          `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[LISTS]}.txt`,
        ),
      );
      genericDevicePaths.addProjectContentTargetFilepath(
        DIFFS,
        { type: ROMS, payload: { consoleName } },
        path.join(
          projectDiffsRomsBaseDirpath,
          `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[DIFFS]}.txt`,
        ),
      );
      genericDevicePaths.addProjectContentTargetFilepath(
        FAILED,
        { type: ROMS, payload: { consoleName } },
        path.join(
          projectFailedRomsBaseDirpath,
          `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[FAILED]}.txt`,
        ),
      );

      for (const mediaName of mediaNames) {
        genericDevicePaths.addProjectContentTargetFilepath(
          LISTS,
          { type: MEDIA, payload: { consoleName, mediaName } },
          path.join(
            projectListsMediaBaseDirpath,
            mediaName,
            `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[LISTS]}.txt`,
          ),
        );
        genericDevicePaths.addProjectContentTargetFilepath(
          DIFFS,
          { type: MEDIA, payload: { consoleName, mediaName } },
          path.join(
            projectDiffsMediaBaseDirpath,
            mediaName,
            `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[DIFFS]}.txt`,
          ),
        );
        genericDevicePaths.addProjectContentTargetFilepath(
          FAILED,
          { type: MEDIA, payload: { consoleName, mediaName } },
          path.join(
            projectFailedMediaBaseDirpath,
            mediaName,
            `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[FAILED]}.txt`,
          ),
        );
      }

      genericDevicePaths.addProjectContentTargetFilepath(
        LISTS,
        { type: ES_DE_GAMELISTS, payload: { consoleName } },
        path.join(
          projectListsEsDeGamelistsBaseDirpath,
          `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[LISTS]}.xml`,
        ),
      );
      genericDevicePaths.addProjectContentTargetFilepath(
        DIFFS,
        { type: ES_DE_GAMELISTS, payload: { consoleName } },
        path.join(
          projectDiffsEsDeGamediffsBaseDirpath,
          `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[DIFFS]}.xml`,
        ),
      );
      genericDevicePaths.addProjectContentTargetFilepath(
        FAILED,
        { type: ES_DE_GAMELISTS, payload: { consoleName } },
        path.join(
          projectFailedEsDeGamefailedBaseDirpath,
          `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[FAILED]}.xml`,
        ),
      );

      if (isUpdatesConsoleName(consoleName)) {
        genericDevicePaths.addProjectContentTargetFilepath(
          LISTS,
          { type: UPDATES, payload: { consoleName } },
          path.join(
            projectListsUpdatesBaseDirpath,
            `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[LISTS]}.txt`,
          ),
        );
        genericDevicePaths.addProjectContentTargetFilepath(
          DIFFS,
          { type: UPDATES, payload: { consoleName } },
          path.join(
            projectDiffsUpdatesBaseDirpath,
            `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[DIFFS]}.txt`,
          ),
        );
        genericDevicePaths.addProjectContentTargetFilepath(
          FAILED,
          { type: UPDATES, payload: { consoleName } },
          path.join(
            projectFailedUpdatesBaseDirpath,
            `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[FAILED]}.txt`,
          ),
        );
      }

      if (isDlcsConsoleName(consoleName)) {
        genericDevicePaths.addProjectContentTargetFilepath(
          LISTS,
          { type: DLCS, payload: { consoleName } },
          path.join(
            projectListsDlcsBaseDirpath,
            `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[LISTS]}.txt`,
          ),
        );
        genericDevicePaths.addProjectContentTargetFilepath(
          DIFFS,
          { type: DLCS, payload: { consoleName } },
          path.join(
            projectDiffsDlcsBaseDirpath,
            `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[DIFFS]}.txt`,
          ),
        );
        genericDevicePaths.addProjectContentTargetFilepath(
          FAILED,
          { type: DLCS, payload: { consoleName } },
          path.join(
            projectFailedDlcsBaseDirpath,
            `${consoleName}.${DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAME_TO_DEVICE_OUTPUT_FILE_SUFFIX_DICTIONARY[FAILED]}.txt`,
          ),
        );
      }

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

      genericDevicePaths.addContentTargetDirpath(
        { type: ROMS, payload: { consoleName } },
        romsContentTargetDirpath,
      );
      genericDevicePaths.addContentTargetDirpath(
        { type: MEDIA, payload: { consoleName, mediaName: "base" } },
        path.join(contentTargetMediaBaseDirpath, consoleName),
      );
      genericDevicePaths.addContentTargetDirpath(
        { type: ES_DE_GAMELISTS, payload: { consoleName } },
        path.join(contentTargetEsDeGamelistsBaseDirpath, consoleName),
      );

      if (isUpdatesConsoleName(consoleName))
        genericDevicePaths.addContentTargetDirpath(
          { type: UPDATES, payload: { consoleName } },
          path.join(contentTargetUpdatesBaseDirpath, consoleName),
        );

      if (isDlcsConsoleName(consoleName))
        genericDevicePaths.addContentTargetDirpath(
          { type: DLCS, payload: { consoleName } },
          path.join(contentTargetDlcsBaseDirpath, consoleName),
        );

      for (const mediaName of mediaNames)
        genericDevicePaths.addContentTargetDirpath(
          { type: MEDIA, payload: { consoleName, mediaName } },
          path.join(contentTargetMediaBaseDirpath, consoleName, mediaName),
        );

      genericDevicePaths.addContentTargetFilepath(
        { type: ES_DE_GAMELISTS, payload: { consoleName } },
        path.join(
          contentTargetEsDeGamelistsBaseDirpath,
          consoleName,
          "gamelist.xml",
        ),
      );
    }
  };

export default addPathsToGenericDevicePathsWithConsoleNameToMediaNamesSetDictionaryUsingDefaultStrategy;
