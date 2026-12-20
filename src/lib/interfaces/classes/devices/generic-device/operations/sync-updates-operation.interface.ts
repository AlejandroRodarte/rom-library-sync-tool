import type {
  DIFFS,
  FAILED,
} from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { UpdatesConsoleName } from "../../../../../types/content-targets/updates-console-name.type.js";

export interface SyncUpdatesOperation {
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
    name: UpdatesConsoleName;
  };
}
