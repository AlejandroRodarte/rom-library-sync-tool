import type Game from "../../../../../classes/entities/game.class.js";
import type { ConsoleName } from "../../../../../types/consoles/console-name.type.js";
import type { MediaName } from "../../../../../types/media/media-name.type.js";

export interface WriteMediaNameDiffOperation {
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
    games: {
      all: ReadonlyMap<string, Game>;
      selected: ReadonlyMap<string, Game>;
    };
  };
  media: {
    name: MediaName;
  };
}
