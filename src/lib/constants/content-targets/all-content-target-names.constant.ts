import {
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
} from "./content-target-names.constants.js";

const ALL_CONTENT_TARGET_NAMES = [ROMS, MEDIA, ES_DE_GAMELISTS] as const;
export const ALL_CONTENT_TARGET_NAMES_SET: ReadonlySet<
  (typeof ALL_CONTENT_TARGET_NAMES)[number]
> = new Set(ALL_CONTENT_TARGET_NAMES);

export default ALL_CONTENT_TARGET_NAMES;
