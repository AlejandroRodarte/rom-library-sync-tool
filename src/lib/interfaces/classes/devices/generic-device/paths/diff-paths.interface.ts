import type {
  DIFFS,
  LISTS,
} from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";

export interface DiffPaths {
  project: {
    [LISTS]: { dirs: string[]; files: string[] };
    [DIFFS]: { dirs: string[] };
  };
}
