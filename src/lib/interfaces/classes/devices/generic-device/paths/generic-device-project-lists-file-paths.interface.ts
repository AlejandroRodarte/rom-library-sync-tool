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

export interface GenericDeviceProjectListsFilePaths {
  [ROMS]: {
    consoles: Map<ConsoleName, string>; // devices/<device>/lists/roms/<console>.list.txt
  };
  [MEDIA]: {
    consoles: Map<ConsoleName, Map<MediaName, string>>;
  }; // devices/<device>/lists/media/<media-name>/<console>.list.txt
  [ES_DE_GAMELISTS]: {
    consoles: Map<ConsoleName, string>; // devices/<device>/lists/es-de-gamelists/<console>.list.xml
  };
  [UPDATES]: {
    consoles: Map<UpdatesConsoleName, string>; // devices/<device>/lists/updates/<console>.list.txt
  };
  [DLCS]: {
    consoles: Map<DlcsConsoleName, string>; // devices/<device>/lists/dlcs/<console>.list.txt
  };
}
