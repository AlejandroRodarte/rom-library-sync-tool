import { DIR, FILE } from "../fs/fs-types.constants.js";

const ALL_ROM_FS_TYPES = [FILE, DIR] as const;
export const ALL_ROM_FS_TYPES_SET: ReadonlySet<
  (typeof ALL_ROM_FS_TYPES)[number]
> = new Set(ALL_ROM_FS_TYPES);

export default ALL_ROM_FS_TYPES;
