import { ADD_UPDATE, DELETE_UPDATE } from "./update-diff-action-types.constants.js";

const ALL_UPDATE_DIFF_ACTION_TYPES = [ADD_UPDATE, DELETE_UPDATE] as const;
export const ALL_UPDATE_DIFF_ACTION_TYPES_SET: ReadonlySet<
  (typeof ALL_UPDATE_DIFF_ACTION_TYPES)[number]
> = new Set(ALL_UPDATE_DIFF_ACTION_TYPES);

export default ALL_UPDATE_DIFF_ACTION_TYPES;
