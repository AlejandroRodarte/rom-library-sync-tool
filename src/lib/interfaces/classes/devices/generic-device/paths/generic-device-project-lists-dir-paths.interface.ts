import type {
  DLCS,
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
  UPDATES,
} from "../../../../../constants/content-targets/content-target-names.constants.js";
import type { MediaName } from "../../../../../types/media/media-name.type.js";

export interface GenericDeviceProjectListsDirPaths {
  [ROMS]: string; // devices/<device>/lists/roms/
  [MEDIA]: {
    base: string; // devices/<device>/lists/media/
    names: Map<MediaName, string>; // devices/<device>/lists/media/<media-name>/
  };
  [ES_DE_GAMELISTS]: string; // devices/<device>/lists/es-de-gamelists/
  [UPDATES]: string; // devices/<device>/lists/updates/
  [DLCS]: string; // devices/<device>/lists/dlcs/
}
