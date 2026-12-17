import { FOLDER, GAME } from "./es-de-gamelist-item-types.constants.js";

const ALL_ES_DE_GAMELIST_ITEM_TYPES = [GAME, FOLDER] as const;
export const ALL_ES_DE_GAMELIST_ITEM_TYPES_SET: ReadonlySet<
  (typeof ALL_ES_DE_GAMELIST_ITEM_TYPES)[number]
> = new Set(ALL_ES_DE_GAMELIST_ITEM_TYPES);

export default ALL_ES_DE_GAMELIST_ITEM_TYPES;
