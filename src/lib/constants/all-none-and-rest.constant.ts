import ALL_AND_NONE from "./all-and-none.constant.js";
import { REST } from "./all-none-rest.constants.js";

const ALL_NONE_AND_REST = [...ALL_AND_NONE, REST] as const;
export const ALL_NONE_AND_REST_SET: ReadonlySet<
  (typeof ALL_NONE_AND_REST)[number]
> = new Set(ALL_NONE_AND_REST);

export default ALL_NONE_AND_REST;
