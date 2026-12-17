import type { ES_DE_GAMELISTS } from "../../../../../constants/content-targets/content-target-names.constants.js";
import type { ConsoleName } from "../../../../../types/consoles/console-name.type.js";

export interface GenericDeviceContentTargetsFilePaths {
  [ES_DE_GAMELISTS]: {
    consoles: Map<ConsoleName, string>; // $CONTENT_TARGET_ES_DE_GAMELISTS_DIR_PATH/<console>/gamelist.xml
  };
}
