import type {
  MEDIA,
  ROMS,
} from "../../../../../constants/content-targets/content-target-names.constants.js";
import type {
  DIFFS,
  FAILED,
  LISTS,
  LOGS,
} from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { ContentTargetName } from "../../../../../types/content-targets/content-target-name.type.js";
import type { GenericDeviceContentTargetsDirPaths } from "./generic-device-content-targets-dir-paths.interface.js";
import type { GenericDeviceContentTargetsFilePaths } from "./generic-device-content-targets-file-paths.interface.js";
import type { GenericDeviceProjectDiffsDirPaths } from "./generic-device-project-diffs-dir-paths.interface.js";
import type { GenericDeviceProjectDiffsFilePaths } from "./generic-device-project-diffs-file-paths.interface.js";
import type { GenericDeviceProjectFailedDirPaths } from "./generic-device-project-failed-dir-paths.interface.js";
import type { GenericDeviceProjectFailedFilePaths } from "./generic-device-project-failed-file-paths.interface.js";
import type { GenericDeviceProjectListsDirPaths } from "./generic-device-project-lists-dir-paths.interface.js";
import type { GenericDeviceProjectListsFilePaths } from "./generic-device-project-lists-file-paths.interface.js";

export interface GenericDevicePaths {
  dirs: {
    project: {
      base: string; // devices/<device>/
      [LOGS]: {
        base: string; // devices/<device>/logs/
      };
      [LISTS]: {
        base: string; // devices/<device>/lists/
        "content-targets": {
          [T in ContentTargetName]: GenericDeviceProjectListsDirPaths[T];
        };
      };
      [DIFFS]: {
        base: string; // devices/<device>/diffs/
        "content-targets": {
          [T in ContentTargetName]: GenericDeviceProjectDiffsDirPaths[T];
        };
      };
      [FAILED]: {
        base: string; // devices/<device>/failed/
        "content-targets": {
          [T in ContentTargetName]: GenericDeviceProjectFailedDirPaths[T];
        };
      };
    };
    "content-targets": {
      [T in ContentTargetName]: GenericDeviceContentTargetsDirPaths[T];
    };
  };
  files: {
    project: {
      synced: string; // devices/<device>/synced,
      [LOGS]: {
        duplicates: string; // devices/<device>/logs/duplicates.log.txt
        scrapped: string; // devices/<device>/logs/scrapped.log.txt
      };
      [LISTS]: {
        [T in ContentTargetName]: GenericDeviceProjectListsFilePaths[T];
      };
      [DIFFS]: {
        [T in ContentTargetName]: GenericDeviceProjectDiffsFilePaths[T];
      };
      [FAILED]: {
        [T in ContentTargetName]: GenericDeviceProjectFailedFilePaths[T];
      };
    };
    "content-targets": {
      [
        T in Exclude<ContentTargetName, typeof ROMS | typeof MEDIA>
      ]: GenericDeviceContentTargetsFilePaths[T];
    };
  };
}
