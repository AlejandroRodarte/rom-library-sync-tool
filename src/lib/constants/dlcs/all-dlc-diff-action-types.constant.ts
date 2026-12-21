import { ADD_DLC, DELETE_DLC } from "./dlc-diff-action-types.constants.js";

const ALL_DLC_DIFF_ACTION_TYPES = [ADD_DLC, DELETE_DLC] as const;
export const ALL_DLC_DIFF_ACTION_TYPES_SET: ReadonlySet<
  (typeof ALL_DLC_DIFF_ACTION_TYPES)[number]
> = new Set(ALL_DLC_DIFF_ACTION_TYPES);

export default ALL_DLC_DIFF_ACTION_TYPES;
