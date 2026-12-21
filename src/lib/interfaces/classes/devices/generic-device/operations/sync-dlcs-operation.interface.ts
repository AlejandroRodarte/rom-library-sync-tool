import type {
  DIFFS,
  FAILED,
} from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { DlcsConsoleName } from "../../../../../types/content-targets/dlcs-console-name.type.js";

export interface SyncDlcsOperation {
  paths: {
    project: {
      [DIFFS]: {
        file: string;
      };
      [FAILED]: {
        file: string;
      };
    };
    device: {
      dir: string;
    };
    db: {
      dir: string;
    };
  };
  console: {
    name: DlcsConsoleName;
  };
}
