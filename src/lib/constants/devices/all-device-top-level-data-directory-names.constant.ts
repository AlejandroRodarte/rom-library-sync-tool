import {
  DIFFS,
  FAILED,
  LISTS,
  LOGS,
} from "./device-top-level-data-directory-names.constants.js";

const ALL_DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAMES = [
  LISTS,
  DIFFS,
  FAILED,
  LOGS,
] as const;

export const ALL_DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAMES_SET: ReadonlySet<
  (typeof ALL_DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAMES)[number]
> = new Set(ALL_DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAMES);

export default ALL_DEVICE_TOP_LEVEL_DATA_DIRECTORY_NAMES;
