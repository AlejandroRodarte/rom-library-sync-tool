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

export interface GenericDeviceProjectFailedFilePaths {
  [ROMS]: {
    consoles: Map<ConsoleName, string>; // devices/<device>/failed/roms/<console>.failed.txt
  };
  [MEDIA]: {
    consoles: Map<ConsoleName, Map<MediaName, string>>;
  }; // devices/<device>/failed/media/<media-name>/<console>.failed.txt
  [ES_DE_GAMELISTS]: {
    consoles: Map<ConsoleName, string>; // devices/<device>/failed/es-de-gamelists/<console>.failed.txt
  };
  [UPDATES]: {
    consoles: Map<UpdatesConsoleName, string>; // devices/<device>/failed/updates/<console>.failed.txt
  };
  [DLCS]: {
    consoles: Map<DlcsConsoleName, string>; // devices/<device>/failed/dlcs/<console>.failed.txt
  };
}
