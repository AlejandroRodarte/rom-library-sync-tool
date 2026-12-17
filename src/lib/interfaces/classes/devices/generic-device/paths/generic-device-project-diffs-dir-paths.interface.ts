import type {
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
} from "../../../../../constants/content-targets/content-target-names.constants.js";
import type { MediaName } from "../../../../../types/media/media-name.type.js";

export interface GenericDeviceProjectDiffsDirPaths {
  [ROMS]: string; // devices/<device>/diffs/roms/
  [MEDIA]: {
    base: string; // devices/<device>/diffs/media/
    names: Map<MediaName, string>; // devices/<device>/diffs/media/<media-name>/
  };
  [ES_DE_GAMELISTS]: string; // devices/<device>/diffs/es-de-gamelists/
}
