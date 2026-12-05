import type { ConsoleName } from "../../../../../types/consoles/console-name.type.js";
import type { EsDeGamelistItem } from "../../../../../types/es-de-gamelists/es-de-gamelist-item.type.js";

export interface WriteEsDeGamelistsDiffOperation {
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
    gamelist: {
      game: ReadonlyMap<string, EsDeGamelistItem>;
      folder: ReadonlyMap<string, EsDeGamelistItem>;
    };
  };
}
