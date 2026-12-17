import type {
  DIFFS,
  FAILED,
} from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { ConsoleName } from "../../../../../types/consoles/console-name.type.js";

export interface SyncRomsOperation {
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
    name: ConsoleName;
  };
}
