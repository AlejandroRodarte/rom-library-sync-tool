import type { ALL_ES_DE_GAMELIST_ITEM_TYPES } from "../../constants/es-de-gamelists/all-es-de-gamelist-item-types.constant.js";

export type EsDeGamelistItemType =
  (typeof ALL_ES_DE_GAMELIST_ITEM_TYPES)[number];
