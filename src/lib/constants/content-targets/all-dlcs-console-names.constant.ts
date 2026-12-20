import { NINTENDO_SWITCH } from "../consoles/console-names.constants.js";

const ALL_DLCS_CONSOLE_NAMES = [NINTENDO_SWITCH] as const;
export const ALL_DLCS_CONSOLE_NAMES_SET: ReadonlySet<
  (typeof ALL_DLCS_CONSOLE_NAMES)[number]
> = new Set(ALL_DLCS_CONSOLE_NAMES);

export default ALL_DLCS_CONSOLE_NAMES;
