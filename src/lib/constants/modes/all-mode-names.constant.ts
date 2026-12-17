import ALL_PRIMITIVE_MODE_NAMES from "./all-primitive-mode-names.constant.js";
import {
  DIFF_SYNC,
  LIST_DIFF,
  LIST_DIFF_SYNC,
} from "./mode-names.constants.js";

const ALL_MODE_NAMES = [
  ...ALL_PRIMITIVE_MODE_NAMES,
  LIST_DIFF,
  DIFF_SYNC,
  LIST_DIFF_SYNC,
] as const;
export const ALL_MODE_NAMES_SET: ReadonlySet<(typeof ALL_MODE_NAMES)[number]> =
  new Set(ALL_MODE_NAMES);

export default ALL_MODE_NAMES;
