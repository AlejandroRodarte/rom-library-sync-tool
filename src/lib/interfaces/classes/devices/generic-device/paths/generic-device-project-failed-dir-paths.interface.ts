import type {
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
} from "../../../../../constants/content-targets/content-target-names.constants.js";
import type { MediaName } from "../../../../../types/media/media-name.type.js";

export interface GenericDeviceProjectFailedDirPaths {
  [ROMS]: string; // devices/<device>/failed/roms/
  [MEDIA]: {
    base: string; // devices/<device>/failed/media/
    names: Map<MediaName, string>; // devices/<device>/failed/media/<media-name>/
  };
  [ES_DE_GAMELISTS]: string; // devices/<device>/failed/es-de-gamelists/
}
