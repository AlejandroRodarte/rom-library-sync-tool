import type Dlc from "../../../../../classes/entities/dlc.class.js";
import type Game from "../../../../../classes/entities/game.class.js";
import type {
  DIFFS,
  LISTS,
} from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { DlcsConsoleName } from "../../../../../types/content-targets/dlcs-console-name.type.js";

export interface WriteDlcsDiffOperation {
  paths: {
    project: {
      [LISTS]: {
        file: string;
      };
      [DIFFS]: {
        file: string;
      };
    };
  };
  console: {
    name: DlcsConsoleName;
    updates: {
      all: ReadonlyMap<string, Dlc>;
    };
    games: {
      selected: ReadonlyMap<string, Game>;
    };
  };
}
