import type Game from "../../../../../classes/entities/game.class.js";
import type Rom from "../../../../../classes/entities/rom.class.js";
import type { ConsoleName } from "../../../../../types/consoles/console-name.type.js";

export interface WriteRomsDiffOperation {
  paths: {
    project: {
      list: {
        file: string;
      };
      diff: {
        file: string;
      };
    };
  };
  console: {
    name: ConsoleName;
    roms: {
      all: ReadonlyMap<string, Rom>;
    };
    games: {
      selected: ReadonlyMap<string, Game>;
    };
  };
}
