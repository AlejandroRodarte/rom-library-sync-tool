import { DIFF, LIST, SYNC } from "./mode-names.constants.js";

const ALL_PRIMITIVE_MODE_NAMES = [LIST, DIFF, SYNC] as const;

export const ALL_PRIMITIVE_MODE_NAMES_SET: ReadonlySet<
  (typeof ALL_PRIMITIVE_MODE_NAMES)[number]
> = new Set(ALL_PRIMITIVE_MODE_NAMES);

export default ALL_PRIMITIVE_MODE_NAMES;
