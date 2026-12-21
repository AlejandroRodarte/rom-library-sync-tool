import {
  DLCS,
  ES_DE_GAMELISTS,
  MEDIA,
  ROMS,
  UPDATES,
} from "./content-target-names.constants.js";

const ALL_CONTENT_TARGET_NAMES = [
  ROMS,
  MEDIA,
  ES_DE_GAMELISTS,
  UPDATES,
  DLCS,
] as const;
export const ALL_CONTENT_TARGET_NAMES_SET: ReadonlySet<
  (typeof ALL_CONTENT_TARGET_NAMES)[number]
> = new Set(ALL_CONTENT_TARGET_NAMES);

export default ALL_CONTENT_TARGET_NAMES;
