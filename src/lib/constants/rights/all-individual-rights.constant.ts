import { EXECUTE, READ, WRITE } from "./rights.constants.js";

const ALL_INDIVIDUAL_RIGHTS = [READ, WRITE, EXECUTE] as const;
export const ALL_INDIVIDUAL_RIGHTS_SET: ReadonlySet<
  (typeof ALL_INDIVIDUAL_RIGHTS)[number]
> = new Set(ALL_INDIVIDUAL_RIGHTS);

export default ALL_INDIVIDUAL_RIGHTS;
