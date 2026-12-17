import type {
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
} from "../../../../../constants/content-targets/content-target-names.constants.js";
import type { ConsoleName } from "../../../../../types/consoles/console-name.type.js";
import type { MediaName } from "../../../../../types/media/media-name.type.js";

export interface GenericDeviceProjectDiffsFilePaths {
  [ROMS]: {
    consoles: Map<ConsoleName, string>; // devices/<device>/diffs/roms/<console>.diff.txt
  };
  [MEDIA]: {
    consoles: Map<ConsoleName, Map<MediaName, string>>;
  }; // devices/<device>/diffs/media/<media-name>/<console>.diff.txt
  [ES_DE_GAMELISTS]: {
    consoles: Map<ConsoleName, string>; // devices/<device>/diffs/es-de-gamelists/<console>.diff.xml
  };
}
