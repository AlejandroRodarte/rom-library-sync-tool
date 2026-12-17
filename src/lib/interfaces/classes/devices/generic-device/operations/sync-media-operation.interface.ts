import type {
  DIFFS,
  FAILED,
} from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { ConsoleName } from "../../../../../types/consoles/console-name.type.js";
import type { MediaName } from "../../../../../types/media/media-name.type.js";

export interface SyncMediaOperation {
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
  media: {
    name: MediaName;
  };
}
