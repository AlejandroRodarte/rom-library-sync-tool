import type {
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
} from "../../../../../constants/content-targets/content-target-names.constants.js";
import type { ConsoleName } from "../../../../../types/consoles/console-name.type.js";
import type { MediaName } from "../../../../../types/media/media-name.type.js";

export interface GenericDeviceContentTargetsDirPaths {
  [ROMS]: {
    base: string; // $CONTENT_TARGET_ROMS_DIR_PATH/
    consoles: Map<ConsoleName, string>; // $CONTENT_TARGET_ROMS_DIR_PATH/<console>/
  };
  [MEDIA]: {
    base: string; // $CONTENT_TARGET_MEDIA_DIR_PATH/
    consoles: Map<ConsoleName, { base: string; names: Map<MediaName, string> }>; // $CONTENT_TARGET_MEDIA_DIR_PATH/<console>/<media-name>/
  };
  [ES_DE_GAMELISTS]: {
    base: string; // $CONTENT_TARGET_ES_DE_GAMELISTS_DIR_PATH/
    consoles: Map<ConsoleName, string>; // $CONTENT_TARGET_ES_DE_GAMELISTS_DIR_PATH/<console>/
  };
}
