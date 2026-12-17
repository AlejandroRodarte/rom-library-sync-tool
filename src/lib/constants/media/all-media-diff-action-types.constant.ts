import {
  ADD_MEDIA,
  DELETE_MEDIA,
} from "./media-diff-action-types.constants.js";

const ALL_MEDIA_DIFF_ACTION_TYPES = [ADD_MEDIA, DELETE_MEDIA] as const;
export const ALL_MEDIA_DIFF_ACTION_TYPES_SET: ReadonlySet<
  (typeof ALL_MEDIA_DIFF_ACTION_TYPES)[number]
> = new Set(ALL_MEDIA_DIFF_ACTION_TYPES);

export default ALL_MEDIA_DIFF_ACTION_TYPES;
