import ALL_NONE_AND_REST from "../all-none-and-rest.constant.js";
import ALL_CONSOLE_NAMES from "./all-console-names.constant.js";

const CONSOLE_NAMES_ALL_NONE_AND_REST = [
  ...ALL_CONSOLE_NAMES,
  ...ALL_NONE_AND_REST,
] as const;
export const CONSOLE_NAMES_ALL_NONE_AND_REST_SET: ReadonlySet<
  (typeof CONSOLE_NAMES_ALL_NONE_AND_REST)[number]
> = new Set(CONSOLE_NAMES_ALL_NONE_AND_REST);

export default CONSOLE_NAMES_ALL_NONE_AND_REST;
