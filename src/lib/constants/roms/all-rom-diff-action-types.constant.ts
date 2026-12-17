import { ADD_ROM, DELETE_ROM } from "./rom-diff-action-types.constants.js";

const ALL_ROM_DIFF_ACTION_TYPES = [ADD_ROM, DELETE_ROM] as const;
export const ALL_ROM_DIFF_ACTION_TYPES_SET: ReadonlySet<
  (typeof ALL_ROM_DIFF_ACTION_TYPES)[number]
> = new Set(ALL_ROM_DIFF_ACTION_TYPES);

export default ALL_ROM_DIFF_ACTION_TYPES;
