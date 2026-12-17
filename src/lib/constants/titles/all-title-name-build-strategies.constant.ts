import {
  ES_DE_GAMELIST_NAME,
  ROM_FILENAME,
} from "./title-name-build-strategies.constants.js";

const ALL_TITLE_NAME_BUILD_STRATEGIES = [
  ROM_FILENAME,
  ES_DE_GAMELIST_NAME,
] as const;
export const ALL_TITLE_NAME_BUILD_STRATEGIES_SET: ReadonlySet<
  (typeof ALL_TITLE_NAME_BUILD_STRATEGIES)[number]
> = new Set(ALL_TITLE_NAME_BUILD_STRATEGIES);

export default ALL_TITLE_NAME_BUILD_STRATEGIES;
