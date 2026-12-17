import { DIR, FILE, LINK } from "./fs-types.constants.js";

const ALL_FS_TYPES = [FILE, DIR, LINK] as const;
export const ALL_FS_TYPES_SET: ReadonlySet<(typeof ALL_FS_TYPES)[number]> =
  new Set(ALL_FS_TYPES);

export default ALL_FS_TYPES;
