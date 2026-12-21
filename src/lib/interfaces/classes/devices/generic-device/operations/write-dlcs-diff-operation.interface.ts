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
    games: {
      all: ReadonlyMap<string, Game>;
      selected: ReadonlyMap<string, Game>;
    };
  };
}
