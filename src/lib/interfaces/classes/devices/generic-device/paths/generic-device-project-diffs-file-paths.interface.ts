import type {
  DLCS,
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
  UPDATES,
} from "../../../../../constants/content-targets/content-target-names.constants.js";
import type { ConsoleName } from "../../../../../types/consoles/console-name.type.js";
import type { DlcsConsoleName } from "../../../../../types/content-targets/dlcs-console-name.type.js";
import type { UpdatesConsoleName } from "../../../../../types/content-targets/updates-console-name.type.js";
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
  [UPDATES]: {
    consoles: Map<UpdatesConsoleName, string>; // devices/<device>/diffs/updates/<console>.diff.txt
  };
  [DLCS]: {
    consoles: Map<DlcsConsoleName, string>; // devices/<device>/diffs/dlcs/<console>.diff.txt
  };
}
