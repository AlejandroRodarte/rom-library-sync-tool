import type Game from "../../../../../classes/entities/game.class.js";
import type Update from "../../../../../classes/entities/update.class.js";
import type {
  DIFFS,
  LISTS,
} from "../../../../../constants/devices/device-top-level-data-directory-names.constants.js";
import type { UpdatesConsoleName } from "../../../../../types/content-targets/updates-console-name.type.js";

export interface WriteUpdatesDiffOperation {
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
    name: UpdatesConsoleName;
    updates: {
      all: ReadonlyMap<string, Update>;
    };
    games: {
      selected: ReadonlyMap<string, Game>;
    };
  };
}
