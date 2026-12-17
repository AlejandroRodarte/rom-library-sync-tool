import { ALL, NONE } from "./all-none-rest.constants.js";

const ALL_AND_NONE = [ALL, NONE] as const;
export const ALL_AND_NONE_SET: ReadonlySet<(typeof ALL_AND_NONE)[number]> =
  new Set(ALL_AND_NONE);

export default ALL_AND_NONE;
